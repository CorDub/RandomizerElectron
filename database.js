const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const fs = require("fs");
const path = require("path");

const dbPath = path.join(process.cwd(), 'randomizer.db');

async function initDatabase() {
  try {
    const firstLaunch = !fs.existsSync(dbPath);
    const db = await open({
      filename: dbPath,
      driver: sqlite3.Database
    })

    if (firstLaunch) {
      console.log("Creating new database");
      await db.exec(`
        CREATE TABLE channels (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL
        )`);
    }

    return db;

  } catch(error) {
    console.log("error at initDB ", error)
  }
}

module.exports = { initDatabase };