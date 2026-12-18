import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchMovieById } from '../api/moviesClient';

function MovieDetailPage() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        setLoading(true);
        const data = await fetchMovieById(id);
        setMovie(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    loadMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-2xl">Loading movie details…</div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div>
          <div className="text-2xl mb-4">Movie not found</div>
          <Link to="/" className="text-red-500 hover:text-red-600">
            Go back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-16">
      <div className="container mx-auto max-w-7xl px-10 py-8">
        <Link to="/" className="text-red-500 hover:text-red-600 mb-6 inline-block">
          ← Back to Home
        </Link>
        
        <div className="flex gap-8">
          <div className="flex-shrink-0">
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-96 h-[600px] object-cover rounded-lg"
              loading="eager"
            />
          </div>

          <div className="flex-1">
            <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>
            <div className="flex gap-4 mb-4">
              <span className="bg-red-600 px-3 py-1 rounded">{movie.genre}</span>
              <span>{movie.year}</span>
              <span>⭐ {movie.rating}</span>
            </div>
            <p className="text-lg mb-6 text-gray-300">{movie.description}</p>
            
            <div className="mt-8">
              <h2 className="text-2xl font-bold mb-4">Watch Trailer</h2>
              <div className="aspect-video w-full max-w-4xl">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title={movie.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetailPage;

