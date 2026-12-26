export function findScrollParent(el) {
  while (el) {
    const s = getComputedStyle(el);
    if (s.overflowY === 'auto' || s.overflowY === 'scroll') return el;
    el = el.parentElement;
  }
  return null;
}

export function formatMs(ms) {
  const s = Math.floor(ms / 1000);
  const min = Math.floor(s / 60);
  const sec = s % 60;
  return `${min}:${sec.toString().padStart(2, '0')}`;
}

export function formatSec(sec) {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

// Case-insensitive substring match on title, artist and album.
export function filterSongs(songs, query) {
  if (!query) return songs;
  const q = query.toLowerCase();
  return songs.filter((s) =>
    (s.title || '').toLowerCase().includes(q) ||
    (s.artist || '').toLowerCase().includes(q) ||
    (s.album || '').toLowerCase().includes(q));
}

export function matchesQuery(query, ...fields) {
  if (!query) return true;
  const q = query.toLowerCase();
  return fields.some((f) => (f || '').toLowerCase().includes(q));
}
