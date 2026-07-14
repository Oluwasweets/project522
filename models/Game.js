const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  title: { type: String, required: true },
  developer: { type: String, required: true },
  publisher: { type: String, required: true },
  genre: { type: String, required: true },
  platforms: { type: [String], required: true },
  releaseYear: { type: Number, required: true },
  rating: { type: Number, required: true },
  mode: { type: String, required: true },
  description: { type: String, required: true },
  tags: { type: [String], default: [] }
});

// Weighted text index: title matches score highest, then tags/genre, then description.
// This weighting is the ranking principle for the ISR system's relevance-ranked search.
gameSchema.index(
  { title: 'text', tags: 'text', genre: 'text', developer: 'text', publisher: 'text', description: 'text' },
  { weights: { title: 10, tags: 5, genre: 4, developer: 2, publisher: 2, description: 1 }, name: 'GameTextIndex' }
);

module.exports = mongoose.model('Game', gameSchema);
