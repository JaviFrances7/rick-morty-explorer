import CharacterCard from "./CharacterCard";

function CharactersGrid({ characters }) {
  if (characters.length === 0) {
    return <p className="text-zinc-300 text-2xl mt-16">No characters found</p>;
  }

  return (
    <div
      className="
        w-full
        max-w-7xl
        px-4
        grid
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        xl:grid-cols-5
        gap-6
        mt-16
      "
    >
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          name={character.name}
          image={character.image}
          status={character.status}
          species={character.species}
          gender={character.gender}
        />
      ))}
    </div>
  );
}

export default CharactersGrid;
