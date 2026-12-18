import { useNavigate } from 'react-router-dom';

function MovieCard({ movie }) {
	const navigate = useNavigate();

	const handleClick = () => {
		navigate(`/movies/${movie.id}`);
	};

  return (
    <div 
      className="cursor-pointer transition-transform hover:scale-105"
      onClick={handleClick}
    >
      <img 
        src={movie.posterUrl} 
        alt={movie.title}
        className="w-full h-auto rounded"
      />
      <div className="mt-2">
        <h3 className="text-white text-sm font-semibold truncate">{movie.title}</h3>
        <div className="flex gap-2 text-gray-400 text-xs mt-1">
          <span>{movie.year}</span>
          <span>•</span>
          <span>{movie.genre}</span>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
