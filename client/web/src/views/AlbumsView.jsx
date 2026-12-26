import {useState, useRef, useEffect, useLayoutEffect} from 'react';
import AlbumCover from '../components/AlbumCover.jsx';
import SongTable from '../components/SongTable.jsx';
import SearchBar from '../components/SearchBar.jsx';
import {findScrollParent, filterSongs, matchesQuery} from '../utils.js';
import useSongSort, {sortSongs} from '../hooks/useSongSort.js';

export default function AlbumsView({albums, onPlay, currentSongId, onAddToPlaylist, resetKey}) {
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

  function handleSelect(key) {
    const sp = getScrollParent();
    if (sp) savedScroll.current = sp.scrollTop;
    setDetailSearch('');
    setSelected(key);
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

  const album = selected ? albums.find((a) => `${a.name}::${a.artist}` === selected) : null;

  if (selected && album) {
    return (
      <div ref={rootRef}>
        <button
          onClick={() => setSelected(null)}
          className="text-sm text-blue-600 dark:text-blue-400 hover:underline mb-2"
        >← Albums</button>
        <div className="flex items-end gap-4 mb-6">
          <AlbumCover coverId={album.coverId} className="w-32 h-32 rounded-lg" />
          <div>
            <h2 className="text-xl font-bold">{album.name}</h2>
            <p className="text-gray-500 dark:text-neutral-400">{album.artist}</p>
          </div>
        </div>
        <div className="sticky top-0 z-10 bg-white dark:bg-neutral-900">
          <SearchBar value={detailSearch} onChange={setDetailSearch} />
        </div>
        <SongTable
          songs={sortSongs(filterSongs(album.songs, detailSearch), sortKey, sortDir)}
          onPlay={onPlay}
          currentSongId={currentSongId}
          onAddToPlaylist={onAddToPlaylist}
          showCover={false}
          sortKey={sortKey}
          sortDir={sortDir}
          onSort={onSort}
        />
      </div>
    );
  }

  return (
    <div ref={rootRef}>
      <div className="sticky top-0 z-10 bg-white dark:bg-neutral-900">
        <SearchBar value={listSearch} onChange={setListSearch} />
      </div>
      <h2 className="text-xl font-bold mb-4">Albums</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {albums.filter((a) => matchesQuery(listSearch, a.name, a.artist)).map((album) => (
          <button
            key={`${album.name}::${album.artist}`}
            onClick={() => handleSelect(`${album.name}::${album.artist}`)}
            className="text-left group"
          >
            <div className="aspect-square rounded-lg overflow-hidden mb-2">
              <AlbumCover
                coverId={album.coverId}
                className="w-full h-full group-hover:scale-105 transition-transform"
              />
            </div>
            <div className="text-sm font-medium truncate">{album.name}</div>
            <div className="text-xs text-gray-400 dark:text-neutral-500 truncate">{album.artist}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
