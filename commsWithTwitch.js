import tmi from "tmi.js";

let twitchClient;

export async function openWebSocket(channel, channelChange, choices, totalVotes) {
    if (!twitchClient) {
      twitchClient = new tmi.Client({
        channels: [channel],
        connection: {
          reconnect: true,
          secure: true
        }
      });

      try {
        await twitchClient.connect();
      } catch (error) {
        channel = ""
      }
      
      twitchClient.on('connected', (addr, port) => console.log(`Connected to ${addr}:${port}`));
      twitchClient.on('disconnected', reason => console.log('Disconnected:', reason));

      twitchClient.on('join', (channel, username, self) => {
        if (self) console.log(`Successfully joined ${channel}`);
        setTimeout(() => {
          channelChange = false;
        }, 250)
      });

      twitchClient.on('message', (chan, tags, message, self) => {
        if (isCounting === true) {
          for (const choice of choices) {
            if (message.toLowerCase() === choice.instruction) {
              choice.count += 1
              totalVotes += 1
              for (const choice of choices) {
                choice.percentage = Math.round((choice.count * 100) / totalVotes)
              }
              continue;
            }
          }
        } 
      })
    } 
  }