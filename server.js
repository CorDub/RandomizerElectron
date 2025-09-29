import { WebSocketServer } from "ws";
import express from "express";
import cors from "cors";
import http from "http";
import { initDatabase } from "./database.js";
import path from "path";
import { fileURLToPath } from "url";
import { ipcMain } from "electron";
import { openWebSocket } from "./commsWithTwitch.js";
import tmi from "tmi.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

let twitchClient;

async function get_channel() {
  const row = await db.get('SELECT name FROM channels LIMIT 1');
  return row || {}
}

async function set_channel(channelName) {
  const response = await db.run(
    `INSERT INTO channels (id, name) VALUES (1, ?) 
    ON CONFLICT(id) DO UPDATE SET name = excluded.name`,
    channelName
  );
  return response
}

async function openWebSocket() {
  const channel = await get_channel();
  if (!twitchClient) {
    twitchClient = new tmi.Client({
      channels: [channel],
      connection: {
        reconnect: true,
        secure: true
      }
    });
  }
}

async function startServer() {
  app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
  }));

  app.use(express.json());

  const db = await initDatabase();

  // app.post('/channel', async (req, res) => {
  //   const { channelName } = req.body;
  //   await db.run(
  //     `INSERT INTO channels (id, name) VALUES (1, ?) 
  //     ON CONFLICT(id) DO UPDATE SET name = excluded.name`,
  //     channelName
  //   );
  //   res.sendStatus(200);
  // })

  // app.get('/channel', async (req, res) => {
  //   const row = await db.get('SELECT name FROM channels LIMIT 1');
  //   res.status(200).json(row || {});
  // })

  app.use(express.static(path.join(__dirname, "dist")));

  const server = http.createServer(app);
  const wss = new WebSocketServer({ server });

  ipcMain.handle('openWebSocket', openWebSocket(get_channel()));

  server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  })
}

startServer();
