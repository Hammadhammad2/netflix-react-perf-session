function Banner({ movie }) {
	if (!movie) return null;

	return (
		<div className='relative h-[80vh] w-full'>
			{/* Main banner image */}
			<img
				src={movie.bannerUrl}
				alt={movie.title}
				className='w-full h-full object-cover'
			/>
			<div className='absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent'>
				<div className='absolute bottom-20 left-10 max-w-2xl'>
					<h1 className='text-6xl font-bold mb-4 text-white'>{movie.title}</h1>
					<div className='flex gap-4 mb-6 text-white'>
						<span>{movie.year}</span>
						<span>{movie.genre}</span>
						<span>⭐ {movie.rating}</span>
					</div>
					<div className='flex gap-4'>
						<button className='bg-white hover:bg-gray-200 text-black px-8 py-3 rounded text-lg font-semibold'>
							▶ Play
						</button>
						<button className='bg-gray-600/70 hover:bg-gray-600/90 text-white px-8 py-3 rounded text-lg font-semibold'>
							ℹ More Info
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Banner;
