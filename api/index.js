require('dotenv').config();
const mongoose = require('mongoose');
const { createApp } = require('../expressApp');

const app = createApp();

// Vercel functions are stateless per-invocation but can reuse a warm
// container, so cache the connection instead of reconnecting every request.
let connectionPromise = null;
function ensureConnected() {
  if (mongoose.connection.readyState === 1) return Promise.resolve();
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGODB_URI).catch((err) => {
      connectionPromise = null;
      throw err;
    });
  }
  return connectionPromise;
}

module.exports = async (req, res) => {
  try {
    await ensureConnected();
  } catch (err) {
    console.error('Database connection failed:', err);
    res.statusCode = 500;
    res.end('Database connection failed');
    return;
  }
  app(req, res);
};
