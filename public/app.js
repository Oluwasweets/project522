const form = document.getElementById('search-form');
const resultsEl = document.getElementById('results');
const countEl = document.getElementById('result-count');
const genreSelect = document.getElementById('genre');
const platformSelect = document.getElementById('platform');

async function loadMeta() {
  const res = await fetch('/api/meta');
  if (!res.ok) throw new Error(`/api/meta failed: ${res.status}`);
  const meta = await res.json();
  for (const g of meta.genres) {
    const opt = document.createElement('option');
    opt.value = g; opt.textContent = g;
    genreSelect.appendChild(opt);
  }
  for (const p of meta.platforms) {
    const opt = document.createElement('option');
    opt.value = p; opt.textContent = p;
    platformSelect.appendChild(opt);
  }
}

function renderResults(games) {
  resultsEl.innerHTML = '';
  countEl.textContent = `${games.length} result${games.length === 1 ? '' : 's'}`;
  for (const g of games) {
    const card = document.createElement('div');
    card.className = 'card';
    const scoreHtml = typeof g.score === 'number' ? `<span class="score">score ${g.score.toFixed(2)}</span>` : '';
    card.innerHTML = `
      ${scoreHtml}
      <h3>${g.title}</h3>
      <div class="meta">${g.genre} &middot; ${g.releaseYear} &middot; ${g.platforms.join(', ')}</div>
      <div class="desc">${g.description}</div>
      <div class="tags">${g.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <div class="rating">Rating: ${g.rating}</div>
    `;
    resultsEl.appendChild(card);
  }
}

async function runSearch() {
  const q = document.getElementById('q').value;
  const genre = genreSelect.value;
  const platform = platformSelect.value;
  const yearMin = document.getElementById('yearMin').value;
  const yearMax = document.getElementById('yearMax').value;
  const sort = document.getElementById('sort').value;

  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (genre) params.set('genre', genre);
  if (platform) params.set('platform', platform);
  if (yearMin) params.set('yearMin', yearMin);
  if (yearMax) params.set('yearMax', yearMax);
  if (sort) params.set('sort', sort);

  const res = await fetch(`/api/search?${params.toString()}`);
  if (!res.ok) throw new Error(`/api/search failed: ${res.status}`);
  const data = await res.json();
  renderResults(data.results);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  runSearch().catch(err => {
    resultsEl.innerHTML = `<p class="error">Search failed: ${err.message}</p>`;
    console.error(err);
  });
});

document.getElementById('reset-btn').addEventListener('click', () => {
  form.reset();
  runSearch().catch(err => {
    resultsEl.innerHTML = `<p class="error">Search failed: ${err.message}</p>`;
    console.error(err);
  });
});

loadMeta().then(runSearch).catch(err => {
  resultsEl.innerHTML = `<p class="error">Could not load games: ${err.message}. Check that the server is running and try reloading.</p>`;
  console.error(err);
});
