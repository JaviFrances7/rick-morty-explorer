export async function getEpisodeCharacters(query) {
  try {
    const trimmedQuery = query.trim();

    if (trimmedQuery === "") {
      return [];
    }

    let endpoint = "";

    const isNumber = /^\d+$/.test(trimmedQuery);

    const isEpisodeCode = /^S\d{2}E\d{2}$/i.test(trimmedQuery);

    if (isNumber) {
      endpoint = `https://rickandmortyapi.com/api/episode/${trimmedQuery}`;
    } else if (isEpisodeCode) {
      endpoint = `https://rickandmortyapi.com/api/episode/?episode=${trimmedQuery}`;
    } else {
      endpoint = `https://rickandmortyapi.com/api/episode/?name=${trimmedQuery}`;
    }

    // BUSCAR EPISODIO
    const response = await fetch(endpoint);

    const data = await response.json();

    if (data.error) {
      return [];
    }

    const episode = data.results ? data.results[0] : data;

    if (!episode.characters) {
      return [];
    }

    // EXTRAER IDS
    const characterIds = episode.characters.map((url) => {
      return url.split("/").pop();
    });

    // DIVIDIR EN BLOQUES
    const chunkSize = 20;

    const chunks = [];

    for (let i = 0; i < characterIds.length; i += chunkSize) {
      chunks.push(characterIds.slice(i, i + chunkSize));
    }

    // HACER FETCH DE CADA BLOQUE
    const responses = await Promise.all(
      chunks.map(async (chunk) => {
        const response = await fetch(
          `https://rickandmortyapi.com/api/character/${chunk.join(",")}`,
        );

        return response.json();
      }),
    );

    // APLANAR ARRAY
    const characters = responses.flat();

    return characters;
  } catch (error) {
    console.log(error);

    return [];
  }
}
