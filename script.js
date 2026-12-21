// Countdown: the +05:30 offset fixes the target to IST on every device
const target = Date.parse('2027-01-16T16:00:00+05:30');
function tick() {
  const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
  for (const k in v) document.querySelector(`[data-unit="${k}"]`).textContent = String(v[k]).padStart(2, '0');
  if (!s) document.getElementById('count-title').textContent = 'The celebration has begun';
}
tick();
setInterval(tick, 1000);

// Gallery: missing files become a quiet placeholder and are skipped in the viewer
const grid = document.querySelector('.os-grid');
const box = document.querySelector('.os-box');
const big = box.querySelector('img');
let current;
for (let n = 1; n <= 6; n++) {
  const tile = document.createElement('button');
  const img = new Image();
  tile.type = 'button';
  img.alt = `Oscar and Simran, photo ${n}`;
  img.loading = 'lazy';
  img.onerror = () => { tile.disabled = true; tile.textContent = 'Photo coming soon'; };
  img.src = `assets/gallery/gallery-0${n}.jpg`;
  tile.append(img);
  tile.onclick = () => { show(tile); box.showModal(); };
  grid.append(tile);
}
function show(tile) {
  current = tile;
  const img = tile.querySelector('img');
  big.src = img.src;
  big.alt = img.alt;
}
function step(dir) {
  const list = [...grid.querySelectorAll('button:not(:disabled)')];
  show(list[(list.indexOf(current) + dir + list.length) % list.length]);
}
box.addEventListener('click', e => {
  const act = e.target.dataset.act;
  if (act === 'prev') step(-1);
  else if (act === 'next') step(1);
  else if (act === 'close' || e.target === box) box.close();
});
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'ArrowRight') step(1);
});

// Music: starts only when the visitor taps
const song = document.getElementById('song');
const btn = document.querySelector('.os-music');
const label = btn.querySelector('span');
const state = (playing, text) => { btn.setAttribute('aria-pressed', playing); label.textContent = text; };
const missing = () => state(false, 'Music unavailable');
song.addEventListener('error', missing);
song.addEventListener('playing', () => state(true, 'Pause music'));
song.addEventListener('pause', () => { if (!song.error) state(false, 'Play music'); });
btn.addEventListener('click', () => {
  if (song.error) song.load(); // retry after a failed load
  if (song.paused || song.error) song.play().catch(missing);
  else song.pause();
});
