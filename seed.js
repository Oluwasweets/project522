require('dotenv').config();
const mongoose = require('mongoose');
const { connect } = require('./db');
const Game = require('./models/Game');
const games = require('./data/games.json');

async function seed() {
  const instance = await connect();
  await Game.deleteMany({});
  await Game.insertMany(games);
  console.log(`Seeded ${games.length} game records into the database.`);
  await mongoose.disconnect();
  if (instance) await instance.stop();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
