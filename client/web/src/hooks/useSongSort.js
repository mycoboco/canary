import {useMemo, useState} from 'react';

// Returns songs ordered by `key` (title/artist/album/genre); a null key keeps
// the incoming order (server, track or playlist order).
export function sortSongs(songs, key, dir) {
  if (!key) return songs;
  const sign = dir === 'desc' ? -1 : 1;
  return [...songs].sort((a, b) =>
    sign * (a[key] || '').localeCompare(b[key] || '', undefined, {sensitivity: 'base'}),
  );
}

// Header click cycle: asc -> desc -> off (back to the default order).
export function nextSort(key, sortKey, sortDir) {
  if (key !== sortKey) return {key, dir: 'asc'};
  if (sortDir === 'asc') return {key, dir: 'desc'};
  return {key: null, dir: 'asc'};
}

// Local sort state for views that don't need it lifted.
export default function useSongSort() {
  const [sort, setSort] = useState({key: null, dir: 'asc'});
  const onSort = (key) => setSort((s) => nextSort(key, s.key, s.dir));
  return {sortKey: sort.key, sortDir: sort.dir, onSort};
}

export function useSortedSongs(songs, sortKey, sortDir) {
  return useMemo(() => sortSongs(songs, sortKey, sortDir), [songs, sortKey, sortDir]);
}
