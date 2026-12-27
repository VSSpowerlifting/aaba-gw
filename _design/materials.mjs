// Draws the cloth and paper tiles and lifts the supplied mark off its square.
// Run from the repository root: node _design/materials.mjs
// The output is original to this site and repeatable: the same seed gives the same files.
import sharp from 'sharp';

const size = 512;
let seed = 827;
const random = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32;
const normal = () => Array.from({ length: 6 }, random).reduce((a, b) => a + b - 0.5, 0) / 0.707;

// Smooth noise that repeats at the tile edge, so the seams do not show.
function noise(cellX, cellY) {
  const columns = size / cellX;
  const rows = size / cellY;
  const grid = Array.from({ length: columns * rows }, normal);
  const at = (i, j) => grid[(j % rows) * columns + (i % columns)];
  const ease = (t) => t * t * (3 - 2 * t);
  return (x, y) => {
    const i = Math.floor(x / cellX);
    const j = Math.floor(y / cellY);
    const a = ease(x / cellX - i);
    const b = ease(y / cellY - j);
    return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b)
      + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
  };
}

// Mid-grey leaves the color beneath unchanged under a soft-light blend.
async function tile(file, quality, shade) {
  const pixels = Buffer.alloc(size * size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      pixels[y * size + x] = Math.max(0, Math.min(255, Math.round(128 + shade(x, y))));
    }
  }
  const { size: bytes } = await sharp(pixels, { raw: { width: size, height: size, channels: 1 } })
    .webp({ quality, effort: 6 })
    .toFile(file);
  console.log(file, bytes);
}

// Book cloth: a plain weave with uneven threads.
const thread = 4;
const threads = () => Array.from({ length: size / thread }, normal);
const [warp, weft] = [threads(), threads()];
const [warpSlub, weftSlub, wear, lint] = [noise(4, 64), noise(64, 4), noise(128, 128), noise(2, 2)];
await tile('public/images/cloth.webp', 42, (x, y) => {
  const [i, j] = [Math.floor(x / thread), Math.floor(y / thread)];
  const round = (t) => Math.sin(Math.PI * ((t % thread) + 0.5) / thread) - 0.62;
  const over = (i + j) % 2 === 0
    ? round(x) + warp[i] * 0.08 + warpSlub(x, y) * 0.15
    : round(y) + weft[j] * 0.08 + weftSlub(x, y) * 0.15;
  return over * 58 + wear(x, y) * 4 + lint(x, y) * 5;
});

// Uncoated paper: fine tooth with a little fiber clouding.
const [tooth, felt, fiber] = [noise(2, 2), noise(4, 4), noise(16, 8)];
await tile('public/images/paper.webp', 38, (x, y) =>
  tooth(x, y) * 13 + felt(x, y) * 11 + fiber(x, y) * 5);

// The mark, with transparency in place of its burgundy square. The letterforms are untouched.
const field = [152, 39, 45];
const cream = [255, 248, 239];
const { data, info } = await sharp('public/images/aaba-logo.png').removeAlpha().raw()
  .toBuffer({ resolveWithObject: true });
const mark = Buffer.alloc(info.width * info.height * 4);
for (let p = 0; p < info.width * info.height; p += 1) {
  const cover = field.reduce((sum, value, k) => sum + (data[p * 3 + k] - value) / (cream[k] - value), 0) / 3;
  mark.set([...cream, Math.round(Math.max(0, Math.min(1, cover)) * 255)], p * 4);
}
await sharp(mark, { raw: { width: info.width, height: info.height, channels: 4 } })
  .extract({ left: 144, top: 162, width: 512, height: 476 })
  .webp({ lossless: true })
  .toFile('public/images/aaba-mark.webp');
