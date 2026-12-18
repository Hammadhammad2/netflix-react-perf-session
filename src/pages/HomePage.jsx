import { useState, useEffect } from 'react';
import { fetchMovies } from '../api/moviesClient';
import Banner from '../components/Banner';
import MovieGrid from '../components/MovieGrid';
import { heroBannerImage } from '../data/imageImports';

function HomePage() {
	const [movies, setMovies] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [heroMovie, setHeroMovie] = useState(null);

	useEffect(() => {
		const loadMovies = async () => {
			try {
				setLoading(true);
				setError(null);
				const data = await fetchMovies();
				setMovies(data);
				// Use the first movie from the API response as the hero movie
				// Override bannerUrl with hero image from assets
				if (data.length > 0) {
					setHeroMovie({
						...data[0],
						bannerUrl: heroBannerImage,
					});
				}
				setLoading(false);
			} catch (err) {
				setError(err.message);
				setLoading(false);
			}
		};
		loadMovies();
	}, []);

	return (
		<div className='pt-16'>
			{/* Render Banner with hero movie from API */}
			{heroMovie && <Banner movie={heroMovie} />}
			{loading ? (
				<div className='text-white text-center py-20'>Loading trending titles…</div>
			) : error ? (
				<div className='text-white text-center py-20'>
					<div className='text-red-500 mb-4'>Error: {error}</div>
					<div>Failed to load movies. Please try again later.</div>
				</div>
			) : (
				<div className='px-10 py-8'>
					<h2 className='text-3xl font-bold mb-6 text-white text-center'>
						Top trending for you
					</h2>
					<MovieGrid movies={movies} />
				</div>
			)}
		</div>
	);
}

export default HomePage;
