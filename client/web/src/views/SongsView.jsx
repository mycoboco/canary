import {useMemo, useRef, useState, useEffect} from 'react';
import {filterSongs} from '../utils.js';
import SearchBar from '../components/SearchBar.jsx';
import SongTable from '../components/SongTable.jsx';
import {nextSort, useSortedSongs} from '../hooks/useSongSort.js';

export default function SongsView({
  songs, onPlay, currentSongId, onAddToPlaylist,
  search, onSearchChange, sortKey, sortDir, onSortChange
}) {
  const searchRef = useRef(null);
  const [stickyOffset, setStickyOffset] = useState(0);

  const filtered = useMemo(() => filterSongs(songs, search), [search, songs]);

  const sorted = useSortedSongs(filtered, sortKey, sortDir);

  useEffect(() => {
    if (searchRef.current) setStickyOffset(searchRef.current.offsetHeight);
  }, []);

  const onSort = (key) => {
    const next = nextSort(key, sortKey, sortDir);
    onSortChange(next.key, next.dir);
  };

  return (
    <div>
      <div ref={searchRef} className="sticky top-0 z-10 bg-white dark:bg-neutral-900">
        <SearchBar value={search} onChange={onSearchChange} />
      </div>
      <h2 className="text-xl font-bold mb-4">Songs</h2>
      <SongTable
        virtualized
        stickyOffset={stickyOffset}
        songs={sorted}
        onPlay={onPlay}
        currentSongId={currentSongId}
        onAddToPlaylist={onAddToPlaylist}
        sortKey={sortKey}
        sortDir={sortDir}
        onSort={onSort}
      />
    </div>
  );
}
