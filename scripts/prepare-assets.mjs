import sharp from "sharp";

await sharp("artwork/ocean-adventure.png")
  .resize({ width: 2000 })
  .webp({ quality: 88 })
  .toFile("public/images/ocean-adventure.webp");
const names = ["materi", "simulasi", "kuis", "latihan"];
for (let index = 0; index < 4; index++) {
  const { data, info } = await sharp("artwork/learning-icons.png")
    .extract({
      left: (index % 2) * 800,
      top: Math.floor(index / 2) * 800,
      width: 800,
      height: 800,
    })
    .resize(400, 400)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const seen = new Uint8Array(width * height);
  const queue = [];
  const add = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const pixel = y * width + x;
    if (seen[pixel]) return;
    seen[pixel] = 1;
    const offset = pixel * 4;
    if (Math.min(data[offset], data[offset + 1], data[offset + 2]) < 231)
      return;
    queue.push(pixel);
  };
  for (let x = 0; x < width; x++) {
    add(x, 0);
    add(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    add(0, y);
    add(width - 1, y);
  }
  // Remove only edge-connected white, preserving white areas within each icon.
  for (let cursor = 0; cursor < queue.length; cursor++) {
    const pixel = queue[cursor];
    data[pixel * 4 + 3] = 0;
    const x = pixel % width;
    const y = Math.floor(pixel / width);
    add(x - 1, y);
    add(x + 1, y);
    add(x, y - 1);
    add(x, y + 1);
  }
  await sharp(data, { raw: { width, height, channels: 4 } })
    .trim()
    .webp({ quality: 92 })
    .toFile(`public/images/${names[index]}.webp`);
}
