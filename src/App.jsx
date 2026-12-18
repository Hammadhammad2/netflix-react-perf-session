import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import MovieDetailPage from './pages/MovieDetailPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

function App() {
	return (
		<div className='min-h-screen bg-black'>
			<header className='fixed top-0 w-full z-50 bg-black/80 backdrop-blur-sm'>
				<div className='container mx-auto max-w-7xl px-10 py-4 flex items-center justify-between'>
					<Link to='/' className='text-red-600 text-3xl font-bold'>
						NETFLIX
					</Link>
					<nav className='flex gap-6'>
						<Link to='/' className='text-white hover:text-gray-300'>
							Home
						</Link>
						<Link to='/login' className='text-white hover:text-gray-300'>
							Login
						</Link>
						<Link to='/signup' className='text-white hover:text-gray-300'>
							Signup
						</Link>
					</nav>
				</div>
			</header>
			<Routes>
				<Route path='/' element={<HomePage />} />
				<Route path='/movies/:id' element={<MovieDetailPage />} />
				<Route path='/login' element={<LoginPage />} />
				<Route path='/signup' element={<SignupPage />} />
			</Routes>
		</div>
	);
}

export default App;
