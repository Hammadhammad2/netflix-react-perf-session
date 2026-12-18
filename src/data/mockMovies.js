import { posters, heroBannerImage } from './imageImports';

// Helper function to shuffle array
function shuffleArray(array) {
	const shuffled = [...array];
	for (let i = shuffled.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
	}
	return shuffled;
}

export function generateMockMovies(count) {
	const movies = [];
	const titles = [
		'The Dark Knight',
		'Inception',
		'Interstellar',
		'The Matrix',
		'Pulp Fiction',
		'Fight Club',
		'Forrest Gump',
		'The Shawshank Redemption',
		'The Godfather',
		'Titanic',
		'Avatar',
		'Avengers: Endgame',
		'Jurassic Park',
		'Star Wars',
		'The Lord of the Rings',
		'Harry Potter',
		'Spider-Man',
		'Iron Man',
		'Black Panther',
		'Wonder Woman',
		'The Joker',
		'Parasite',
		'1917',
		'Dune',
		'No Time to Die',
		'Top Gun: Maverick',
		'Everything Everywhere All at Once',
		'The Batman',
		'Doctor Strange',
		'Thor',
	];

	const genres = [
		'Action',
		'Drama',
		'Comedy',
		'Thriller',
		'Horror',
		'Sci-Fi',
		'Romance',
		'Adventure',
	];

	// Shuffle movies array to randomize order
	const shuffledTitles = shuffleArray([...titles]);
	const shuffledGenres = shuffleArray([...genres]);
	const shuffledPosters = shuffleArray([...posters]);

	for (let i = 0; i < count; i++) {
		const titleIndex = i % shuffledTitles.length;
		const genreIndex = i % shuffledGenres.length;

		movies.push({
			id: i + 1,
			title: `${shuffledTitles[titleIndex]} ${
				i >= shuffledTitles.length ? Math.floor(i / shuffledTitles.length) + 1 : ''
			}`.trim(),
			year: 2000 + (i % 25),
			genre: shuffledGenres[genreIndex],
			rating: (4 + Math.random() * 1).toFixed(1),
			// Randomly assign poster images
			posterUrl: shuffledPosters[i % shuffledPosters.length],
			// Use single banner image for all movies
			bannerUrl: heroBannerImage,
			description: `A captivating ${shuffledGenres[
				genreIndex
			].toLowerCase()} film that will keep you on the edge of your seat. This movie features an incredible storyline with amazing performances and stunning visuals.`,
		});
	}

	// Shuffle the final movies array to randomize the order
	return shuffleArray(movies);
}
