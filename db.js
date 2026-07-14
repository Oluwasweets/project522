const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

// Uses a real local MongoDB if MONGODB_URI is set (e.g. a system install or Atlas cluster).
// Otherwise spins up a real mongod binary via mongodb-memory-server, storing its data files
// under ./mongo-data so records persist across restarts without requiring a separate install.
async function connect() {
  const uri = process.env.MONGODB_URI;
  if (uri) {
    await mongoose.connect(uri);
    console.log(`Connected to MongoDB Atlas (${uri.replace(/\/\/.*@/, '//<credentials>@')})`);
    return null;
  }

  const { MongoMemoryServer } = require('mongodb-memory-server');
  const dbPath = path.join(__dirname, 'mongo-data');
  fs.mkdirSync(dbPath, { recursive: true });
  const instance = await MongoMemoryServer.create({
    instance: { dbPath, storageEngine: 'wiredTiger' },
    binary: { skipMD5: true }
  });
  const memUri = instance.getUri('csc522games');
  await mongoose.connect(memUri);
  console.log(`Connected to local MongoDB instance at ${memUri}`);
  return instance;
}

module.exports = { connect };
