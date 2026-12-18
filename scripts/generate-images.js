import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const assetsDir = path.join(__dirname, '../src/assets/images');
const heroBannerDir = path.join(assetsDir, 'banners');
const posterDir = path.join(assetsDir, 'posters');

// Create directories
if (!fs.existsSync(assetsDir)) fs.mkdirSync(assetsDir, { recursive: true });
if (!fs.existsSync(heroBannerDir)) fs.mkdirSync(heroBannerDir, { recursive: true });
if (!fs.existsSync(posterDir)) fs.mkdirSync(posterDir, { recursive: true });

function downloadImage(url, filepath) {
	return new Promise((resolve, reject) => {
		const file = fs.createWriteStream(filepath);
		https
			.get(url, response => {
				if (response.statusCode === 302 || response.statusCode === 301) {
					// Follow redirect
					https
						.get(response.headers.location, redirectResponse => {
							redirectResponse.pipe(file);
							file.on('finish', () => {
								file.close();
								resolve();
							});
						})
						.on('error', reject);
				} else {
					response.pipe(file);
					file.on('finish', () => {
						file.close();
						resolve();
					});
				}
			})
			.on('error', reject);
	});
}

async function generateImages() {
	console.log('Generating images...');

	// Generate hero banner (large image for slow LCP)
	console.log('Downloading hero banner...');
	const heroBannerUrl = 'https://picsum.photos/seed/netflix-hero-banner/5000/2813';
	await downloadImage(heroBannerUrl, path.join(heroBannerDir, 'hero-banner.jpg'));
	console.log('Hero banner downloaded');

	// Generate only 5 poster images
	console.log('Downloading poster images...');
	for (let i = 1; i <= 5; i++) {
		const posterUrl = `https://picsum.photos/seed/poster${i}/600/900`;
		const posterPath = path.join(posterDir, `poster-${i}.jpg`);
		await downloadImage(posterUrl, posterPath);
		console.log(`Downloaded poster ${i}/5...`);
	}

	console.log('All images generated successfully!');
}

generateImages().catch(console.error);
