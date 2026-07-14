require('dotenv').config();
const { connect } = require('./db');
const { createApp } = require('./expressApp');

const PORT = process.env.PORT || 3000;

async function main() {
  await connect();

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`CSC 522 Game ISR System running at http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
