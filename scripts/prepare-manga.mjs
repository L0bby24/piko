// Turns one volume of "Give My Regards to Black Jack" (a PDF from
// https://densho810.com/free/) into web pages for Piko.
//
// Only needed when adding a volume. Get the two tools first, then run it:
//   yarn add --dev mupdf sharp
//   node scripts/prepare-manga.mjs volume.pdf public/manga/black-jack
import { mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import * as mupdf from 'mupdf';
import sharp from 'sharp';

const WIDTH = 1000;
const [, , pdf, folder, from = '0', every = '1'] = process.argv;

mkdirSync(folder, { recursive: true });
const book = mupdf.Document.openDocument(readFileSync(pdf), 'application/pdf');
let total = 0;

// "from" and "every" let several copies of this script share the work.
for (let index = Number(from); index < book.countPages(); index += Number(every)) {
	const page = book.loadPage(index);
	const [left, , right] = page.getBounds();
	const scale = (WIDTH * 1.5) / (right - left);
	const picture = page.toPixmap(
		mupdf.Matrix.scale(scale, scale),
		mupdf.ColorSpace.DeviceRGB,
		false
	);
	const file = join(folder, `${String(index + 1).padStart(3, '0')}.webp`);
	await sharp(Buffer.from(picture.asPNG()))
		.resize({ width: WIDTH, height: 1414, fit: 'fill' })
		.webp({ quality: 68, effort: 5 })
		.toFile(file);
	total += statSync(file).size;
	picture.destroy();
	page.destroy();
}
console.log(`Page ${Number(from) + 1} onwards: ${Math.round(total / 1024)} KB`);
