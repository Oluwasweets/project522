require('dotenv').config();
const express = require('express');
const path = require('path');
const { connect } = require('./db');
const apiRoutes = require('./routes/search');

const PORT = process.env.PORT || 3000;

async function main() {
  await connect();

  const app = express();
  app.use(express.json());
  app.use('/api', apiRoutes);
  app.use(express.static(path.join(__dirname, 'public')));

  app.listen(PORT, () => {
    console.log(`CSC 522 Game ISR System running at http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
