// One-off evaluation harness: runs the test queries from EVALUATION.md against a
// running instance of the server and prints a precision/recall/F1 table.
// Usage: npm start (in one terminal), then: node evaluate.js

const BASE = process.env.BASE_URL || 'http://localhost:3000';

const tests = [
  { q: 'zelda', relevant: ['The Legend of Zelda: Breath of the Wild'] },
  { q: 'valve', relevant: ['Portal', 'Portal 2', 'Half-Life 2', 'Half-Life: Alyx', 'Counter-Strike: Global Offensive', 'Dota 2'] },
  { q: 'survival horror', relevant: ['Resident Evil 4', 'Resident Evil Village', 'Silent Hill 2', 'The Last of Us'] },
  { q: 'stealth', relevant: ['Metal Gear Solid', 'Metal Gear Solid V: The Phantom Pain', 'Dishonored', 'The Last of Us'] },
  { q: 'puzzle', relevant: ['Portal', 'Portal 2', 'Tetris'] },
  { q: 'moba', relevant: ['League of Legends', 'Dota 2'] },
  { q: 'battle royale', relevant: ['Fortnite'] },
  { q: 'jrpg', relevant: ['Final Fantasy VII', 'Persona 5 Royal', 'Chrono Trigger'] },
  { q: 'open world', relevant: ['The Legend of Zelda: Breath of the Wild', 'The Witcher 3: Wild Hunt', 'Red Dead Redemption 2', 'Grand Theft Auto V', 'Elden Ring', 'Metal Gear Solid V: The Phantom Pain'] },
  { q: 'racing', relevant: ['Mario Kart 8 Deluxe', 'Gran Turismo 7'] }
];

async function run() {
  const rows = [];
  let sumP = 0, sumR = 0, sumF1 = 0;

  for (const t of tests) {
    const res = await fetch(`${BASE}/api/search?q=${encodeURIComponent(t.q)}`);
    const data = await res.json();
    const retrievedTitles = data.results.map(g => g.title);
    const relevantRetrieved = retrievedTitles.filter(title => t.relevant.includes(title));

    const precision = retrievedTitles.length ? relevantRetrieved.length / retrievedTitles.length : 0;
    const recall = t.relevant.length ? relevantRetrieved.length / t.relevant.length : 0;
    const f1 = (precision + recall) > 0 ? (2 * precision * recall) / (precision + recall) : 0;

    sumP += precision; sumR += recall; sumF1 += f1;

    rows.push({
      query: t.q,
      retrieved: retrievedTitles.length,
      relevantRetrieved: relevantRetrieved.length,
      totalRelevant: t.relevant.length,
      precision, recall, f1,
      missed: t.relevant.filter(r => !retrievedTitles.includes(r)),
      extra: retrievedTitles.filter(r => !t.relevant.includes(r))
    });
  }

  console.log('| # | Query | Retrieved | Relevant Retrieved | Precision | Recall | F1 |');
  console.log('|---|---|---|---|---|---|---|');
  rows.forEach((r, i) => {
    console.log(`| Q${i + 1} | ${r.query} | ${r.retrieved} | ${r.relevantRetrieved}/${r.totalRelevant} | ${r.precision.toFixed(2)} | ${r.recall.toFixed(2)} | ${r.f1.toFixed(2)} |`);
  });
  console.log(`| **Avg** | | | | ${(sumP / rows.length).toFixed(2)} | ${(sumR / rows.length).toFixed(2)} | ${(sumF1 / rows.length).toFixed(2)} |`);

  console.log('\n--- Details (missed / extra) ---');
  rows.forEach(r => {
    if (r.missed.length || r.extra.length) {
      console.log(`Q: "${r.query}" | missed: [${r.missed.join(', ')}] | extra (unjudged as relevant): [${r.extra.join(', ')}]`);
    }
  });
}

run().catch(err => { console.error(err); process.exit(1); });
