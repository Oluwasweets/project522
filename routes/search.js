const express = require('express');
const router = express.Router();
const Game = require('../models/Game');

// GET /api/meta - distinct filter values for the search form (genres, platforms, year range)
router.get('/meta', async (req, res) => {
  const [genres, platforms, years] = await Promise.all([
    Game.distinct('genre'),
    Game.distinct('platforms'),
    Game.distinct('releaseYear')
  ]);
  res.json({
    genres: genres.sort(),
    platforms: platforms.sort(),
    yearMin: Math.min(...years),
    yearMax: Math.max(...years)
  });
});

// GET /api/search?q=&genre=&platform=&yearMin=&yearMax=&sort=relevance|rating|year
// This is the core ISR query interface: free-text query against the weighted text
// index (ranking principle = MongoDB's TF/IDF-like textScore over weighted fields),
// combined with structured field filters (boolean AND).
router.get('/search', async (req, res) => {
  const { q, genre, platform, yearMin, yearMax, sort } = req.query;

  const filter = {};
  if (genre) filter.genre = genre;
  if (platform) filter.platforms = platform;
  if (yearMin || yearMax) {
    filter.releaseYear = {};
    if (yearMin) filter.releaseYear.$gte = Number(yearMin);
    if (yearMax) filter.releaseYear.$lte = Number(yearMax);
  }

  let query;
  let projection = {};
  if (q && q.trim()) {
    filter.$text = { $search: q.trim() };
    projection = { score: { $meta: 'textScore' } };
    query = Game.find(filter, projection);
    if (sort === 'rating') query = query.sort({ rating: -1 });
    else if (sort === 'year') query = query.sort({ releaseYear: -1 });
    else query = query.sort({ score: { $meta: 'textScore' } }); // default: relevance
  } else {
    query = Game.find(filter);
    if (sort === 'year') query = query.sort({ releaseYear: -1 });
    else query = query.sort({ rating: -1 }); // default when no query: highest rated first
  }

  const results = await query.exec();
  res.json({ count: results.length, results });
});

// GET /api/games - full listing (browse mode)
router.get('/games', async (req, res) => {
  const games = await Game.find({}).sort({ title: 1 });
  res.json({ count: games.length, results: games });
});

// GET /api/games/:id
router.get('/games/:id', async (req, res) => {
  const game = await Game.findById(req.params.id);
  if (!game) return res.status(404).json({ error: 'Game not found' });
  res.json(game);
});

module.exports = router;
