/**
 * The Great Coffee Rating App — Frontend Logic
 * Communicates with Flask backend at localhost:5000
 */

const API_BASE = 'http://localhost:5000/api';

let coffees = [];
let maxVotes = 1;          // used to compute vote-bar widths
let votedSet = new Set();  // track which coffees the user has voted on (session)

// ── Boot ──────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadCoffees();
});

// ── Fetch coffees from backend ────────────────────────────────────────────────
async function loadCoffees() {
  try {
    const res = await fetch(`${API_BASE}/coffees`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    coffees = await res.json();
    maxVotes = Math.max(...coffees.map(c => c.votes), 1);
    renderCoffees();
    updateTotalVotes();
  } catch (err) {
    console.error('Failed to load coffees:', err);
    document.getElementById('coffee-list').innerHTML =
      `<p style="color:#C8760A;text-align:center;padding:2rem;">
        ⚠️ Could not reach the backend.<br>
        <small style="color:#8A7A60">Make sure the Flask server is running on port 5000.</small>
      </p>`;
  }
}

// ── Render all coffee cards ───────────────────────────────────────────────────
function renderCoffees() {
  const list = document.getElementById('coffee-list');
  list.innerHTML = '';   // clear loading state

  coffees.forEach((coffee, index) => {
    const card = buildCard(coffee, index);
    list.appendChild(card);
  });
}

// ── Build a single card ───────────────────────────────────────────────────────
function buildCard(coffee, index) {
  const hasVoted = votedSet.has(coffee.id);
  const barWidth = maxVotes > 0 ? Math.round((coffee.votes / maxVotes) * 100) : 0;

  const article = document.createElement('article');
  article.className = 'coffee-card';
  article.dataset.id = coffee.id;

  article.innerHTML = `
    <!-- Left: info block -->
    <div class="card-info">
      <div class="card-top">
        <span class="card-emoji" aria-hidden="true">${coffee.emoji}</span>
        <h2 class="card-name">${escHtml(coffee.name)}</h2>
      </div>
      <p class="card-desc">${escHtml(coffee.description)}</p>
      <div class="card-meta">
        <span class="card-votes" id="votes-label-${coffee.id}">
          ${coffee.votes} vote${coffee.votes !== 1 ? 's' : ''}
        </span>
        <div class="vote-bar-wrap" role="progressbar"
             aria-valuenow="${coffee.votes}" aria-valuemax="${maxVotes}">
          <div class="vote-bar" id="bar-${coffee.id}"
               style="width:${barWidth}%"></div>
        </div>
      </div>
    </div>

    <!-- Right: price + vote button -->
    <div class="card-right">
      <div>
        <div class="card-price">₹${coffee.price}</div>
        <div class="card-price-label">per cup</div>
      </div>
      <button class="vote-btn ${hasVoted ? 'voted' : ''}"
              id="btn-${coffee.id}"
              aria-label="${hasVoted ? 'Remove vote from' : 'Vote for'} ${coffee.name}"
              onclick="handleVote(${coffee.id})">
        ${hasVoted ? '✓' : '+'}
      </button>
    </div>
  `;

  return article;
}

// ── Handle vote / unvote ──────────────────────────────────────────────────────
async function handleVote(coffeeId) {
  const hasVoted = votedSet.has(coffeeId);
  const endpoint = hasVoted ? 'unvote' : 'vote';
  const btn = document.getElementById(`btn-${coffeeId}`);

  // Optimistic UI
  btn.disabled = true;

  try {
    const res = await fetch(`${API_BASE}/coffees/${coffeeId}/${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const updated = await res.json();

    // Update local state
    if (hasVoted) {
      votedSet.delete(coffeeId);
    } else {
      votedSet.add(coffeeId);
    }

    // Patch the coffees array
    const idx = coffees.findIndex(c => c.id === coffeeId);
    if (idx !== -1) coffees[idx] = updated;

    // Recalculate max
    maxVotes = Math.max(...coffees.map(c => c.votes), 1);

    // Re-render
    renderCoffees();
    updateTotalVotes();

    // Bump animation on the new button
    const newBtn = document.getElementById(`btn-${coffeeId}`);
    if (newBtn) {
      newBtn.classList.add('bump');
      newBtn.addEventListener('animationend', () => newBtn.classList.remove('bump'), { once: true });
    }

    showToast(hasVoted
      ? `Vote removed from ${updated.name}`
      : `Voted for ${updated.name}! ☕`
    );

  } catch (err) {
    console.error('Vote failed:', err);
    showToast('⚠️ Vote failed — is the backend running?');
    btn.disabled = false;
  }
}

// ── Update total votes counter in header ──────────────────────────────────────
function updateTotalVotes() {
  const total = coffees.reduce((sum, c) => sum + c.votes, 0);
  const el = document.getElementById('total-votes');
  if (el) el.textContent = total.toLocaleString('en-IN');
}

// ── Toast notification ────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ── Utility ───────────────────────────────────────────────────────────────────
function escHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
