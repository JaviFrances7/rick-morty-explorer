import { useState } from "react";

function CharacterCard({ name, image, status, species, gender }) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div
      className="
        relative
        group
        bg-zinc-900
        rounded-2xl
        overflow-hidden
        w-full
        shadow-lg
        cursor-pointer
      "
      onClick={() => setShowInfo(!showInfo)}
    >
      <img src={image} alt={name} className="w-full h-72 object-cover" />

      <div className="p-4">
        <h2
          className="
            text-white
            text-2xl
            font-bold
            text-center
          "
        >
          {name}
        </h2>
      </div>

      <div
        className={`
          absolute
          inset-0
          bg-black/85
          transition
          duration-300
          flex
          flex-col
          justify-center
          gap-4
          p-6

          ${showInfo ? "opacity-100" : "opacity-0"}

          group-hover:opacity-100
        `}
      >
        <h3 className="text-lime-400 text-2xl font-bold">{name}</h3>

        <p className="text-white">
          <span className="text-lime-400 font-semibold">Status:</span> {status}
        </p>

        <p className="text-white">
          <span className="text-lime-400 font-semibold">Species:</span>{" "}
          {species}
        </p>

        <p className="text-white">
          <span className="text-lime-400 font-semibold">Gender:</span> {gender}
        </p>
      </div>
    </div>
  );
}

export default CharacterCard;
