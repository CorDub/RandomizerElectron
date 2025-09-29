const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { WebSocketServer } = require("ws");
const express = require("express");
const cors = require("cors");
const http = require("http");
const { initDatabase } = require("../database.js");
const tmi = require("tmi.js");

const appExpress = express();
const PORT = 3001;

let twitchClient;
let db;
let channelNameBackend;

async function get_channel() {
  try {
    console.log("get_channel called")
    const row = await db.get('SELECT name FROM channels LIMIT 1');
    if (row) {
      channelNameBackend = row.name
      console.log('channelNameBackend', channelNameBackend);
    }
    return row || {}
  } catch (error) {
    console.log("error getting channel ", error)
  }
  
}

async function set_channel(channelName) {
  try {
    if (channelNameBackend) {
      await twitchClient.part(channelNameBackend);
      console.log(`Left ${channelNameBackend}`);
      await twitchClient.join(channelName);
      console.log(`Joined ${channelName}`);
    }

    const response = await db.run(
      `INSERT INTO channels (id, name) VALUES (1, ?) 
      ON CONFLICT(id) DO UPDATE SET name = excluded.name`,
      channelName
    );
    return response;
  } catch(error) {
    console.log("error setting channel", error)
    return {"error": error}
  }
}

async function openWebSocket(win) {
  try {
    console.log('opening web socket');
    const channel = await get_channel();
    console.log('channel', channel);
    if (!twitchClient) {
      twitchClient = new tmi.Client({
        channels: [channel.name],
        connection: {
          reconnect: true,
          secure: true
        }
      });
    }

    try {
      await twitchClient.connect();
    } catch (error) {
      channelNameBackend = ""
    }

    twitchClient.on('connected', (addr, port) => console.log(`Connected to ${addr}:${port}`));
    twitchClient.on('disconnected', reason => console.log('Disconnected:', reason));

    twitchClient.on('join', (channel, username, self) => {
      if (self) console.log(`Successfully joined ${channel}`);
      setTimeout(() => {
        win.webContents.send("channelChange", false);
      }, 250)
    });

    twitchClient.on('message', (chan, tags, message, self) => {
      win.webContents.send("messageReceived", message)
    })

    console.log('sebsocket opened ', channel)
  } catch (error) {
    console.log(error);
  }
}

async function startServer(win) {
  try {
    appExpress.use(cors({
      origin: 'http://localhost:5173',
      credentials: true
    }));

    appExpress.use(express.json());

    db = await initDatabase();

    appExpress.use(express.static(path.join(__dirname, "../dist", "index.html")));

    const server = http.createServer(appExpress);
    const wss = new WebSocketServer({ server });

    ipcMain.handle('openWebSocket', async() => {return await openWebSocket(win)});
    ipcMain.handle('getChannel', async () => {return await get_channel()});
    ipcMain.handle('setChannel', async(event, newChannel) => {return await set_channel(newChannel)})

    server.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    })
  } catch(error) {
    console.log("error starting server", error)
  }
  
}

app.whenReady().then(async() => {
  try {
    const win = new BrowserWindow({
      title: 'Main window',
      webPreferences: {
        preload: path.join(__dirname, "preload.js")
      }
    })

    await startServer(win);

    win.loadFile(path.join(__dirname, '../dist/index.html'));
  } catch (error) {
    console.log("error :", error);
  }
})