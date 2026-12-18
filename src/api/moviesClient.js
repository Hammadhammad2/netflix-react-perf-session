// TMDB API Configuration - Real API calls with actual network latency
// Add your own free TMDB API key to a .env file (see .env.example)
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_POSTER_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const TMDB_BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/w1280';

// Helper function to map genre IDs to names
function getGenreName(genreId) {
	const genreMap = {
		28: 'Action',
		12: 'Adventure',
		16: 'Animation',
		35: 'Comedy',
		80: 'Crime',
		99: 'Documentary',
		18: 'Drama',
		10751: 'Family',
		14: 'Fantasy',
		36: 'History',
		27: 'Horror',
		10402: 'Music',
		9648: 'Mystery',
		10749: 'Romance',
		878: 'Sci-Fi',
		10770: 'TV Movie',
		53: 'Thriller',
		10752: 'War',
		37: 'Western',
	};
	return genreMap[genreId] || 'Action';
}

// Fetch popular movies from TMDB - Real API call
export async function fetchMovies() {
	const response = await fetch(
		`${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`
	);

	if (!response.ok) {
		throw new Error('Failed to fetch movies');
	}

	const data = await response.json();

	// Transform TMDB data to our app's format
	// Use real TMDB images for posters and banners
	return data.results.slice(0, 50).map(movie => ({
		id: movie.id,
		title: movie.title,
		year: new Date(movie.release_date).getFullYear(),
		genre: movie.genre_ids?.[0] ? getGenreName(movie.genre_ids[0]) : 'Action',
		rating: (movie.vote_average / 2).toFixed(1), // Convert 10-point scale to 5-point
		// Use real TMDB poster images
		posterUrl: movie.poster_path
			? `${TMDB_POSTER_BASE_URL}${movie.poster_path}`
			: `https://via.placeholder.com/500x750?text=${encodeURIComponent(movie.title)}`,
		// Use real TMDB backdrop images for banners
		bannerUrl: movie.backdrop_path
			? `${TMDB_BACKDROP_BASE_URL}${movie.backdrop_path}`
			: `https://via.placeholder.com/1920x1080?text=${encodeURIComponent(movie.title)}`,
		description: movie.overview || 'No description available.',
	}));
}

// Fetch single movie by ID from TMDB - Real API call
export async function fetchMovieById(id) {
	const response = await fetch(
		`${TMDB_BASE_URL}/movie/${id}?api_key=${TMDB_API_KEY}&language=en-US`
	);

	if (!response.ok) {
		throw new Error('Movie not found');
	}

	const movie = await response.json();

	// Transform TMDB data to our app's format
	// Use real TMDB images for posters and banners
	return {
		id: movie.id,
		title: movie.title,
		year: new Date(movie.release_date).getFullYear(),
		genre: movie.genres?.[0]?.name || 'Action',
		rating: (movie.vote_average / 2).toFixed(1), // Convert 10-point scale to 5-point
		// Use real TMDB poster images
		posterUrl: movie.poster_path
			? `${TMDB_POSTER_BASE_URL}${movie.poster_path}`
			: `https://via.placeholder.com/500x750?text=${encodeURIComponent(movie.title)}`,
		// Use real TMDB backdrop images for banners
		bannerUrl: movie.backdrop_path
			? `${TMDB_BACKDROP_BASE_URL}${movie.backdrop_path}`
			: `https://via.placeholder.com/1920x1080?text=${encodeURIComponent(movie.title)}`,
		description: movie.overview || 'No description available.',
	};
}
