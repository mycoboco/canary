import {useState, useRef, useEffect, useLayoutEffect} from 'react';
import SongTable from '../components/SongTable.jsx';
import SearchBar from '../components/SearchBar.jsx';
import {findScrollParent, filterSongs, matchesQuery} from '../utils.js';
import useSongSort, {sortSongs} from '../hooks/useSongSort.js';

export default function ArtistsView({
  artists,
  albums,
  onPlay,
  currentSongId,
  onAddToPlaylist,
  resetKey
}) {
  const [selected, setSelected] = useState(null);
  const {sortKey, sortDir, onSort} = useSongSort();
  const [listSearch, setListSearch] = useState('');
  const [detailSearch, setDetailSearch] = useState('');
  const rootRef = useRef(null);
  const savedScroll = useRef(0);
  const initialResetKey = useRef(resetKey);

  useEffect(() => {
    if (resetKey !== initialResetKey.current) {
      setSelected(null);
      setDetailSearch('');
      savedScroll.current = 0;
    }
  }, [resetKey]);

  function getScrollParent() {
    return rootRef.current ? findScrollParent(rootRef.current) : null;
  }

  function handleSelect(name) {
    const sp = getScrollParent();
    if (sp) savedScroll.current = sp.scrollTop;
    setDetailSearch('');
    setSelected(name);
  }

  useLayoutEffect(() => {
    const sp = getScrollParent();
    if (!sp) return;
    if (selected) {
      sp.scrollTop = 0;
    } else if (savedScroll.current > 0) {
      sp.scrollTop = savedScroll.current;
    }
  }, [selected]);

  if (selected) {
    const artistAlbums = albums.filter((a) => a.artist === selected);
    const artist = artists.find((a) => a.name === selected);
    return (
      <div ref={rootRef}>
        <button
          onClick={() => setSelected(null)}
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-2"
        >← Artists</button>
        <h2 className="text-xl font-bold mb-4">{selected}</h2>
        <div className="sticky top-0 z-10 bg-white dark:bg-neutral-900">
          <SearchBar value={detailSearch} onChange={setDetailSearch} />
        </div>
        {artistAlbums.map((album) => ({...album, songs: filterSongs(album.songs, detailSearch)}))
          .filter((album) => album.songs.length > 0)
          .map((album) => (
          <div key={album.name} className="mb-6">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-neutral-400 mb-2">{album.name}</h3>
            <SongTable
              songs={sortSongs(album.songs, sortKey, sortDir)}
              onPlay={onPlay}
              currentSongId={currentSongId}
              onAddToPlaylist={onAddToPlaylist}
              sortKey={sortKey}
              sortDir={sortDir}
              onSort={onSort}
            />
          </div>
        ))}
        {artistAlbums.length === 0 && artist && (
          <SongTable
            songs={sortSongs(filterSongs(artist.songs, detailSearch), sortKey, sortDir)}
            onPlay={onPlay}
            currentSongId={currentSongId}
            onAddToPlaylist={onAddToPlaylist}
            sortKey={sortKey}
            sortDir={sortDir}
            onSort={onSort}
          />
        )}
      </div>
    );
  }

  return (
    <div ref={rootRef}>
      <div className="sticky top-0 z-10 bg-white dark:bg-neutral-900">
        <SearchBar value={listSearch} onChange={setListSearch} />
      </div>
      <h2 className="text-xl font-bold mb-4">Artists</h2>
      <ul className="space-y-1">
        {artists.filter((a) => matchesQuery(listSearch, a.name)).map((a) => (
          <li key={a.name}>
            <button
              onClick={() => handleSelect(a.name)}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-800 flex justify-between"
            >
              <span>{a.name}</span>
              <span className="text-gray-400 dark:text-neutral-500 text-sm">{a.count} songs</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
