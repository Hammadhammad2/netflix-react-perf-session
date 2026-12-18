// Import poster images as modules - Vite will process them
import poster1 from '../assets/images/posters/poster-1.jpg';
import poster2 from '../assets/images/posters/poster-2.jpg';
import poster3 from '../assets/images/posters/poster-3.jpg';
import poster4 from '../assets/images/posters/poster-4.jpg';
import poster5 from '../assets/images/posters/poster-5.jpg';
// Import high-quality hero poster (~1MB)
import heroPoster from '../assets/images/posters/hero-poster.jpg';

export const posters = [poster1, poster2, poster3, poster4, poster5];

// Use dedicated high-quality hero poster image (~1.1MB) instead of regular poster
export const heroBannerImage = heroPoster;
