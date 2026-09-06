import { useEffect, useState } from "react";

import bg from "../assets/fondobo.jpg";
import logo from "../assets/logo.png";
import Footer from "../components/Footer";

import SearchForm from "../components/SearchForm";
import CharactersGrid from "../components/CharactersGrid";

import { getCharacters } from "../services/CharacterService";
import { getEpisodeCharacters } from "../services/EpisodeService";

function Home() {
  const [characters, setCharacters] = useState([]);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [episodeSearch, setEpisodeSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [loadingMore, setLoadingMore] = useState(false);

  const [page, setPage] = useState(1);

  useEffect(() => {
    async function loadCharacters() {
      try {
        if (page === 1) {
          setLoading(true);
        } else {
          setLoadingMore(true);
        }

        const data = await getCharacters(page);

        if (page === 1) {
          setCharacters(data.results);
        } else {
          setCharacters((prevCharacters) => [...prevCharacters, ...data.results]);
        }

        setLoading(false);
        setLoadingMore(false);
      } catch (error) {
        console.log(error);

        setLoading(false);
        setLoadingMore(false);
      }
    }

    loadCharacters();
  }, [page]);

  async function handleEpisodeSearch(value) {
    setEpisodeSearch(value);

    if (value.trim() === "") {
      setPage(1);

      const data = await getCharacters(1);

      setCharacters(data.results);

      return;
    }

    const results = await getEpisodeCharacters(value);

    setCharacters(results);
  }

  const filteredCharacters = characters.filter((character) => {
    if (!character?.name) {
      return false;
    }

    const matchesSearch = character.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus = status === "" || character.status === status;

    return matchesSearch && matchesStatus;
  });

  return (
    <main
      className="
        bg-cover
        bg-center
        bg-fixed
        min-h-screen
        flex
        flex-col
        gap-4
        pt-7
        px-4
        items-center
        text-center
      "
      style={{
        backgroundImage: `url(${bg})`,
      }}
    >
      <img
        className="
          w-52
          sm:w-64
          md:w-80
          mb-4
          drop-shadow-[0_0_15px_rgba(132,255,0,0.35)]
        "
        src={logo}
        alt="Rick and Morty Logo"
      />

      <h1
        className="
          font-extrabold
          text-zinc-100
          text-3xl
          sm:text-4xl
          md:text-5xl
        "
      >
        Rick and Morty Explorer
      </h1>

      <p className="text-zinc-300 text-lg mb-6">
        Search{" "}
        <span className="text-lime-400">
          characters, episodes and locations
        </span>
      </p>

      <SearchForm
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        episodeSearch={episodeSearch}
        setEpisodeSearch={handleEpisodeSearch}
      />

      {loading ? (
        <p className="text-lime-400 text-3xl font-bold mt-20">
          Loading characters...
        </p>
      ) : (
        <>
          <CharactersGrid characters={filteredCharacters} />

          {episodeSearch.trim() === "" && (
            <button
              onClick={() => setPage(page + 1)}
              disabled={loadingMore}
              className="
                mt-12
                mb-16
                bg-lime-400
                text-black
                font-bold
                px-8
                py-4
                rounded-2xl
                hover:scale-105
                hover:bg-lime-300
                transition
                duration-300
                cursor-pointer
                disabled:opacity-50
                disabled:cursor-not-allowed
              "
            >
              {loadingMore ? "Loading..." : "Load More"}
            </button>
          )}
        </>
      )}
      <Footer />
    </main>
  );
}

export default Home;
