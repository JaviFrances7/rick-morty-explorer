function SearchForm({
  search,
  setSearch,
  status,
  setStatus,
  episodeSearch,
  setEpisodeSearch,
}) {
  return (
    <div className="w-full max-w-2xl px-4 flex flex-col gap-4">
      <input
        type="text"
        placeholder="Search characters..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="
          w-full
          bg-zinc-900/80
          border
          border-lime-400/30
          rounded-2xl
          px-6
          py-4
          text-white
          text-lg
          placeholder:text-zinc-400
          focus:outline-none
          focus:border-lime-400
          transition
        "
      />

      <input
        type="text"
        placeholder="Search episode by name or number..."
        value={episodeSearch}
        onChange={(event) => setEpisodeSearch(event.target.value)}
        className="
          w-full
          bg-zinc-900/80
          border
          border-cyan-400/30
          rounded-2xl
          px-6
          py-4
          text-white
          text-lg
          placeholder:text-zinc-400
          focus:outline-none
          focus:border-cyan-400
          transition
        "
      />

      <select
        value={status}
        onChange={(event) => setStatus(event.target.value)}
        className="
          w-full
          bg-zinc-900/80
          border
          border-lime-400/30
          rounded-2xl
          px-6
          py-4
          text-white
          text-lg
          focus:outline-none
          focus:border-lime-400
          transition
          cursor-pointer
        "
      >
        <option value="">All Status</option>
        <option value="Alive">Alive</option>
        <option value="Dead">Dead</option>
        <option value="unknown">Unknown</option>
      </select>
    </div>
  );
}

export default SearchForm;
