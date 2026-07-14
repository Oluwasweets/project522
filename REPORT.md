# Project 1 Report — GameFinder: A Video Game Information Storage & Retrieval System

## 1. Purpose and scope

GameFinder is a small-scale Information Storage & Retrieval (ISR) system: a curated collection of 50 video game records, stored in a database, searchable through a purpose-built website. It demonstrates the full ISR pipeline — record design, indexing, query processing, ranking, and evaluation — at a scale small enough to manually verify correctness.

**Domain:** well-known video games spanning 1980–2022, chosen to give broad coverage across genre (RPG, FPS, platformer, strategy, sports, horror, etc.), platform (arcade, NES/SNES/N64, PlayStation/Xbox generations, Switch, PC, VR), and era, so that test queries can exercise every part of the schema.

## 2. Database design

Implemented in MongoDB (via Mongoose in Node.js). Each record ("document") has the following fields:

| Field | Type | Purpose |
|---|---|---|
| `title` | string | Primary identifier / most heavily weighted search field |
| `developer` | string | Studio that built the game |
| `publisher` | string | Company that published/distributed it |
| `genre` | string | Primary genre classification (controlled-ish vocabulary, ~25 distinct values across the 50 records) |
| `platforms` | array of strings | All platforms the game shipped on — supports faceted filtering |
| `releaseYear` | number | Supports range filtering and recency sorting |
| `rating` | number | Aggregate critic score (0–100), supports quality sorting |
| `mode` | string | Singleplayer / Multiplayer / Both |
| `description` | string | Free-text summary — the "body text" of the document |
| `tags` | array of strings | Free-text keywords (3–5 per record) — the crowd-tag-style layer that captures things genre/platform can't (e.g. "souls-like", "open world", "story-driven") |

This mirrors the classic ISR distinction between **controlled fields** (genre, platform, year — good for filtering/faceting) and **free text** (description, tags — good for relevance-ranked keyword search), which is exactly the pattern real-world systems like library OPACs or Steam's own store pages use (see `project2/ANALYSIS.md` for the Steam comparison).

## 3. Indexing and ranking (the retrieval model)

A single **weighted compound text index** spans `title`, `tags`, `genre`, `developer`, `publisher`, and `description` (see `models/Game.js`):

```
weights: { title: 10, tags: 5, genre: 4, developer: 2, publisher: 2, description: 1 }
```

MongoDB's `$text` operator tokenizes and stems the query, matches it against the index, and computes a **textScore** — a TF/IDF-style relevance score computed per field and combined using the configured weights. A match in `title` therefore outranks the same term appearing only in `description`, which matches standard IR practice of weighting title/subject fields above body text (analogous to field-weighted BM25 in systems like Elasticsearch).

Default sort is by relevance score (`sort={ score: { $meta: 'textScore' } }`); users can also sort by `rating` or by `releaseYear` (newest-first), and can combine free-text search with structured filters (`genre`, `platform`, `yearMin`/`yearMax`) applied as an exact-match/range boolean AND on top of the text search — a hybrid retrieval model combining ranked and Boolean retrieval.

## 4. System architecture

- **Database layer:** MongoDB Atlas (cloud-hosted cluster), connected via `MONGODB_URI` in `.env`. For offline development without an Atlas account, `db.js` falls back to `mongodb-memory-server`, which runs a real local `mongod` binary and persists data to `./mongo-data`.
- **API layer:** Express REST endpoints (`routes/search.js`) — `/api/search`, `/api/meta`, `/api/games`, `/api/games/:id`.
- **Presentation layer:** a static HTML/CSS/JS website (`public/`) with a search box, genre/platform/year filters, sort control, and a responsive card grid of results.

This three-tier separation (data / API / UI) means the retrieval logic (query construction, ranking, filtering) lives entirely in one place (`routes/search.js`) and can be evaluated independently of the UI — which is what `EVALUATION.md` does directly against the API.

## 5. How to reproduce

See `README.md` for setup. In short: `npm install && npm run seed && npm start`, then open `http://localhost:3000`.

## 6. Evaluation

Full methodology, test queries, and precision/recall/F1 results are in `EVALUATION.md`.
