# GameFinder — CSC 522 Project 1

An Information Storage & Retrieval (ISR) system built on a 50-record video game database, with a searchable website.

- **Database:** MongoDB (via Mongoose), 50 hand-curated video game records spanning 1980–2022.
- **Backend:** Node.js + Express REST API with a weighted full-text search index.
- **Frontend:** Static HTML/CSS/JS search UI (keyword search + genre/platform/year filters + sort).
- **Docs:** `REPORT.md` (system design write-up) and `EVALUATION.md` (precision/recall evaluation) — these two files are the project report to submit alongside the code. `project2/` holds the separate Project 2 case study.

## Requirements

- Node.js 18+ (tested on v22)
- No separate MongoDB install needed — the app uses `mongodb-memory-server`, which downloads and runs a real `mongod` binary automatically on first run and stores data under `./mongo-data` so it persists across restarts.
- If you already run MongoDB locally or have an Atlas cluster, set `MONGODB_URI` in a `.env` file (or the environment) and the app will use that instead.

## Setup

```bash
npm install
npm run seed     # loads data/games.json into MongoDB (50 records)
npm start        # starts the web server
```

Then open **http://localhost:3000** in a browser.

## Project layout

```
data/games.json      50 seed records (the "database" content)
models/Game.js       Mongoose schema + weighted text index (the ranking principle)
db.js                MongoDB connection (local mongod via mongodb-memory-server, or MONGODB_URI)
seed.js              Loads/reloads data/games.json into the database
routes/search.js      REST API: /api/search, /api/meta, /api/games, /api/games/:id
server.js            Express app entry point
public/              Frontend website (index.html, app.js, style.css)
REPORT.md            Project 1 design & implementation write-up
EVALUATION.md        Project 1 evaluation (test queries, precision/recall/F1, discussion)
project2/            Project 2 case study + slide outline (separate assignment)
```

## API quick reference

- `GET /api/search?q=open+world&genre=RPG&platform=PC&yearMin=2010&yearMax=2022&sort=relevance`
- `GET /api/meta` — distinct genres/platforms for populating filter dropdowns
- `GET /api/games` — full listing
- `GET /api/games/:id` — single record
