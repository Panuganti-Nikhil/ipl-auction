const firstNames = ['Viraj','Arjun','Rohan','Yash','Ishan','Dev','Kunal','Rudra','Pranav','Aarav','Kabir','Reyansh','Atharv','Aditya','Dhruv','Tanish','Krish','Samar','Nivaan','Vivaan'];
const lastNames = ['Sharma','Verma','Patel','Singh','Reddy','Nair','Iyer','Kulkarni','Yadav','Chopra','Malhotra','Bose','Gill','Saxena','Mehta','Desai','Pillai','Jadeja','Pandey','Rao'];
const roles = ['Batsman', 'Bowler', 'All-rounder', 'Wicketkeeper'];
const countries = ['India','Australia','England','South Africa','New Zealand','Afghanistan','Sri Lanka','West Indies'];
const teams = [
  { id: 'CSK', name: 'Chennai Super Kings', color: '#f3b500' },{ id: 'MI', name: 'Mumbai Indians', color: '#1f4db8' },{ id: 'RCB', name: 'Royal Challengers Bengaluru', color: '#d71920' },{ id: 'KKR', name: 'Kolkata Knight Riders', color: '#4b2a7b' },
  { id: 'SRH', name: 'Sunrisers Hyderabad', color: '#f36f21' },{ id: 'RR', name: 'Rajasthan Royals', color: '#ff4fa0' },{ id: 'DC', name: 'Delhi Capitals', color: '#004ba0' },{ id: 'PBKS', name: 'Punjab Kings', color: '#e30613' },{ id: 'GT', name: 'Gujarat Titans', color: '#0c2340' },{ id: 'LSG', name: 'Lucknow Super Giants', color: '#00a8e8' },
];
const budgets = Object.fromEntries(teams.map((t) => [t.id, 100]));
const players = Array.from({ length: 320 }).map((_, i) => ({
  id: i + 1,
  name: `${firstNames[i % firstNames.length]} ${lastNames[(i * 3) % lastNames.length]}`,
  role: roles[i % roles.length], country: countries[(i * 5) % countries.length], age: 19 + (i % 17), rating: 65 + ((i * 7) % 35),
  basePrice: Number((0.2 + ((i * 13) % 25) / 10).toFixed(1)), soldPrice: null, soldTo: null,
}));

let currentIndex = 0;
let currentBid = players[0].basePrice;

const el = (id) => document.getElementById(id);
const formatCr = (v) => `₹${v.toFixed(1)} Cr`;

function renderTeamSelect() {
  el('teamSelect').innerHTML = teams.map((t) => `<option value="${t.id}">${t.name}</option>`).join('');
}

function renderBudgets() {
  el('teamGrid').innerHTML = teams.map((t) => `<div class="team-pill" style="border-color:${t.color}"><span>${t.id}</span><strong>${formatCr(budgets[t.id])}</strong></div>`).join('');
}

function renderCurrentPlayer() {
  const p = players[currentIndex];
  if (!p) return;
  el('playerName').textContent = p.name;
  el('playerMeta').textContent = `${p.role} • ${p.country} • Age ${p.age}`;
  el('playerRating').textContent = `Rating: ${p.rating}`;
  el('currentBid').textContent = formatCr(currentBid);
}

function renderTable() {
  const q = el('searchInput').value.toLowerCase();
  const role = el('roleFilter').value;
  const filtered = players.filter((p) => p.name.toLowerCase().includes(q) && (role === 'All' || p.role === role));
  el('poolCount').textContent = `Player Pool (${players.length})`;
  el('playerTable').innerHTML = filtered.slice(0, 150).map((p) => `<tr class="${p.soldTo ? 'sold' : ''}"><td>${p.id}</td><td>${p.name}</td><td>${p.role}</td><td>${p.country}</td><td>${formatCr(p.basePrice)}</td><td>${p.soldTo ? `${p.soldTo} - ${formatCr(p.soldPrice)}` : 'Available'}</td></tr>`).join('');
  const sold = players.filter((p) => p.soldTo);
  const total = sold.reduce((s, p) => s + p.soldPrice, 0);
  el('soldCount').textContent = `Sold Players (${sold.length})`;
  el('totalSpend').textContent = `Total Spend: ${formatCr(total)}`;
}

function nextPlayer() {
  if (currentIndex < players.length - 1) {
    currentIndex += 1;
    currentBid = players[currentIndex].basePrice;
  }
}

el('raiseBtn').onclick = () => {
  const team = el('teamSelect').value;
  const next = Number((currentBid + 0.2).toFixed(1));
  if (next <= budgets[team]) currentBid = next;
  renderCurrentPlayer();
};

el('skipBtn').onclick = () => {
  nextPlayer();
  renderCurrentPlayer();
};

el('sellBtn').onclick = () => {
  const team = el('teamSelect').value;
  const p = players[currentIndex];
  if (!p || budgets[team] < currentBid) return;
  p.soldTo = team;
  p.soldPrice = currentBid;
  budgets[team] = Number((budgets[team] - currentBid).toFixed(1));
  nextPlayer();
  renderCurrentPlayer();
  renderBudgets();
  renderTable();
};

el('searchInput').oninput = renderTable;
el('roleFilter').onchange = renderTable;

renderTeamSelect();
renderBudgets();
renderCurrentPlayer();
renderTable();
