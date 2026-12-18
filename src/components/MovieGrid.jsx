import { useState } from 'react';
import MovieCard from './MovieCard';

function MovieGrid({ movies }) {
	const [currentIndex, setCurrentIndex] = useState(0);
	const itemsPerPage = 5;
	const totalPages = Math.ceil(movies.length / itemsPerPage);

	const nextSlide = () => {
		setCurrentIndex((prev) => (prev + 1) % totalPages);
	};

	const prevSlide = () => {
		setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
	};

	return (
		<div className='flex items-center justify-center min-h-[400px] py-8'>
			<div className='relative w-full max-w-6xl mx-auto'>
				{/* Previous Button */}
				<button
					onClick={prevSlide}
					className='absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-black/70 hover:bg-black/90 text-white p-4 rounded-full text-2xl transition-all duration-300 hover:scale-110 shadow-lg backdrop-blur-sm'
					aria-label='Previous'
				>
					‹
				</button>

				{/* Carousel Container */}
				<div className='overflow-hidden mx-16'>
					<div
						className='flex transition-transform duration-500 ease-in-out'
						style={{
							transform: `translateX(-${currentIndex * 100}%)`,
						}}
					>
						{Array.from({ length: totalPages }).map((_, pageIndex) => {
							const pageStart = pageIndex * itemsPerPage;
							const pageMovies = movies.slice(pageStart, pageStart + itemsPerPage);
							
							return (
								<div
									key={pageIndex}
									className='flex gap-6 min-w-full justify-center flex-shrink-0'
								>
									{pageMovies.map((movie, idx) => (
										<div
											key={movie.id}
											className='flex-shrink-0 w-48 transform transition-all duration-300 hover:scale-105'
											style={{
												animation: `fadeInUp 0.5s ease-out ${idx * 0.1}s both`,
											}}
										>
											<MovieCard movie={movie} />
										</div>
									))}
								</div>
							);
						})}
					</div>
				</div>

				{/* Next Button */}
				<button
					onClick={nextSlide}
					className='absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-black/70 hover:bg-black/90 text-white p-4 rounded-full text-2xl transition-all duration-300 hover:scale-110 shadow-lg backdrop-blur-sm'
					aria-label='Next'
				>
					›
				</button>

				{/* Dots Indicator */}
				<div className='flex justify-center gap-2 mt-8'>
					{Array.from({ length: totalPages }).map((_, index) => (
						<button
							key={index}
							onClick={() => setCurrentIndex(index)}
							className={`h-2 rounded-full transition-all duration-300 ${
								index === currentIndex
									? 'w-8 bg-white'
									: 'w-2 bg-white/50 hover:bg-white/70'
							}`}
							aria-label={`Go to page ${index + 1}`}
						/>
					))}
				</div>
			</div>

			<style>{`
				@keyframes fadeInUp {
					from {
						opacity: 0;
						transform: translateY(20px);
					}
					to {
						opacity: 1;
						transform: translateY(0);
					}
				}
			`}</style>
		</div>
	);
}

export default MovieGrid;
