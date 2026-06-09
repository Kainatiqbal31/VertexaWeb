// api/games.js
const API_KEY = 'b97dd83321a74248ae387888dd500e40';

const fetchGames = async () => {
    try {
        const response = await fetch(`https://api.rawg.io/api/games?key=${API_KEY}&page_size=15`);
        if (!response.ok) throw new Error('Failed to fetch games.');
        const data = await response.json();
        return data.results.map((game) => ({
            name: game.name,
            image: game.background_image,
            rating: game.rating,
            released: game.released,
            playUrl: `https://rawg.io/games/${game.slug}`, // Example play link
        }));
    } catch (error) {
        console.error(error.message);
        return [];
    }
};
