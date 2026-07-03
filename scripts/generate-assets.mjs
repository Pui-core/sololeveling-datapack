#!/usr/bin/env node
import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { deflateSync } from "node:zlib";

const DATA_PACK_ICON = "sololeveling/pack.png";
const RESOURCE_PACK_ICON = "sololeveling-resources/pack.png";
const WOLF_DIR = "sololeveling-resources/assets/minecraft/textures/entity/wolf";

const crcTable = new Uint32Array(256);
for (let i = 0; i < 256; i += 1) {
  let c = i;
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[i] = c >>> 0;
}

function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) {
    c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data = Buffer.alloc(0)) {
  const typeBuffer = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function writePng(path, image) {
  mkdirSync(dirname(path), { recursive: true });

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(image.width, 0);
  ihdr.writeUInt32BE(image.height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = image.width * 4;
  const raw = Buffer.alloc((stride + 1) * image.height);
  for (let y = 0; y < image.height; y += 1) {
    raw[y * (stride + 1)] = 0;
    image.pixels.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }

  writeFileSync(
    path,
    Buffer.concat([
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      chunk("IHDR", ihdr),
      chunk("IDAT", deflateSync(raw, { level: 9 })),
      chunk("IEND"),
    ]),
  );
}

function image(width, height) {
  return {
    width,
    height,
    pixels: Buffer.alloc(width * height * 4),
  };
}

function setPixel(img, x, y, color) {
  if (x < 0 || y < 0 || x >= img.width || y >= img.height) return;
  const idx = (Math.floor(y) * img.width + Math.floor(x)) * 4;
  const alpha = (color[3] ?? 255) / 255;
  const inv = 1 - alpha;
  img.pixels[idx] = Math.round(color[0] * alpha + img.pixels[idx] * inv);
  img.pixels[idx + 1] = Math.round(color[1] * alpha + img.pixels[idx + 1] * inv);
  img.pixels[idx + 2] = Math.round(color[2] * alpha + img.pixels[idx + 2] * inv);
  img.pixels[idx + 3] = Math.min(255, Math.round((color[3] ?? 255) + img.pixels[idx + 3] * inv));
}

function fill(img, color) {
  for (let y = 0; y < img.height; y += 1) {
    for (let x = 0; x < img.width; x += 1) setPixel(img, x, y, color);
  }
}

function rect(img, x, y, width, height, color) {
  for (let yy = y; yy < y + height; yy += 1) {
    for (let xx = x; xx < x + width; xx += 1) setPixel(img, xx, yy, color);
  }
}

function strokeRect(img, x, y, width, height, color, thickness = 1) {
  rect(img, x, y, width, thickness, color);
  rect(img, x, y + height - thickness, width, thickness, color);
  rect(img, x, y, thickness, height, color);
  rect(img, x + width - thickness, y, thickness, height, color);
}

function line(img, x0, y0, x1, y1, color, thickness = 1) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const steps = Math.max(Math.abs(dx), Math.abs(dy));
  for (let i = 0; i <= steps; i += 1) {
    const x = x0 + (dx * i) / steps;
    const y = y0 + (dy * i) / steps;
    for (let yy = -Math.floor(thickness / 2); yy <= Math.floor(thickness / 2); yy += 1) {
      for (let xx = -Math.floor(thickness / 2); xx <= Math.floor(thickness / 2); xx += 1) {
        setPixel(img, Math.round(x + xx), Math.round(y + yy), color);
      }
    }
  }
}

function glowLine(img, x0, y0, x1, y1, color) {
  line(img, x0, y0, x1, y1, [color[0], color[1], color[2], 26], 9);
  line(img, x0, y0, x1, y1, [color[0], color[1], color[2], 56], 5);
  line(img, x0, y0, x1, y1, color, 2);
}

function diamond(img, cx, cy, rx, ry, color) {
  for (let y = cy - ry; y <= cy + ry; y += 1) {
    for (let x = cx - rx; x <= cx + rx; x += 1) {
      if (Math.abs(x - cx) / rx + Math.abs(y - cy) / ry <= 1) setPixel(img, x, y, color);
    }
  }
}

function strokeDiamond(img, cx, cy, rx, ry, color, thickness = 1) {
  line(img, cx, cy - ry, cx + rx, cy, color, thickness);
  line(img, cx + rx, cy, cx, cy + ry, color, thickness);
  line(img, cx, cy + ry, cx - rx, cy, color, thickness);
  line(img, cx - rx, cy, cx, cy - ry, color, thickness);
}

function drawDigitalS(img, x, y, scale, color) {
  const s = scale;
  glowLine(img, x + 4 * s, y, x + 18 * s, y, color);
  glowLine(img, x + 3 * s, y + s, x + 3 * s, y + 9 * s, color);
  glowLine(img, x + 4 * s, y + 10 * s, x + 17 * s, y + 10 * s, color);
  glowLine(img, x + 18 * s, y + 11 * s, x + 18 * s, y + 19 * s, color);
  glowLine(img, x + 4 * s, y + 20 * s, x + 18 * s, y + 20 * s, color);
}

function makePackIcon() {
  const img = image(128, 128);

  for (let y = 0; y < 128; y += 1) {
    for (let x = 0; x < 128; x += 1) {
      const dx = (x - 64) / 64;
      const dy = (y - 64) / 64;
      const radial = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy));
      const scan = y % 8 === 0 ? 10 : 0;
      const grid = x % 16 === 0 || y % 16 === 0 ? 9 : 0;
      const noise = ((x * 13 + y * 7) % 11) - 5;
      setPixel(img, x, y, [
        3 + Math.round(8 * radial),
        12 + Math.round(42 * radial) + grid,
        27 + Math.round(68 * radial) + scan + noise,
        255,
      ]);
    }
  }

  strokeRect(img, 5, 5, 118, 118, [0, 215, 255, 44], 7);
  strokeRect(img, 8, 8, 112, 112, [26, 222, 255, 210], 2);
  strokeRect(img, 14, 14, 100, 100, [12, 95, 168, 190], 1);
  strokeRect(img, 22, 22, 84, 84, [0, 224, 255, 82], 1);

  const cyan = [77, 232, 255, 230];
  const blue = [30, 139, 255, 210];
  const violet = [158, 88, 255, 190];

  glowLine(img, 14, 30, 14, 14, cyan);
  glowLine(img, 14, 14, 30, 14, cyan);
  glowLine(img, 98, 14, 114, 14, cyan);
  glowLine(img, 114, 14, 114, 30, cyan);
  glowLine(img, 14, 98, 14, 114, cyan);
  glowLine(img, 14, 114, 30, 114, cyan);
  glowLine(img, 98, 114, 114, 114, cyan);
  glowLine(img, 114, 98, 114, 114, cyan);

  diamond(img, 64, 64, 40, 40, [6, 31, 58, 176]);
  diamond(img, 64, 64, 31, 31, [14, 48, 88, 150]);
  strokeDiamond(img, 64, 64, 43, 43, [0, 210, 255, 52], 7);
  strokeDiamond(img, 64, 64, 40, 40, cyan, 2);
  strokeDiamond(img, 64, 64, 26, 26, blue, 1);

  for (let y = 43; y <= 86; y += 8) {
    line(img, 39, y, 89, y, [47, 205, 255, 38], 1);
  }

  drawDigitalS(img, 41, 39, 2, [108, 244, 255, 238]);
  glowLine(img, 50, 52, 78, 80, violet);
  glowLine(img, 78, 52, 50, 80, blue);
  rect(img, 60, 59, 8, 8, [5, 16, 30, 230]);
  strokeRect(img, 58, 57, 12, 12, [116, 244, 255, 212], 1);

  for (let i = 0; i < 9; i += 1) {
    rect(img, 31 + i * 8, 101, 4, 2, [55, 219, 255, 130]);
  }

  return img;
}

function makeWolfTexture(kind) {
  const img = image(64, 32);
  fill(img, [7, 8, 13, 255]);

  for (let y = 0; y < 32; y += 1) {
    for (let x = 0; x < 64; x += 1) {
      const pulse = Math.max(0, 1 - Math.abs(x - 32) / 32);
      const shade = ((x * 5 + y * 3) % 9) - 4;
      setPixel(img, x, y, [8 + shade, 9 + Math.round(10 * pulse), 17 + Math.round(19 * pulse), 118]);
    }
  }

  rect(img, 0, 0, 16, 16, [13, 15, 22, 255]);
  rect(img, 18, 13, 28, 10, [10, 11, 17, 255]);
  rect(img, 46, 14, 15, 6, [9, 10, 14, 255]);
  rect(img, 18, 23, 6, 9, [8, 9, 13, 255]);
  rect(img, 33, 23, 6, 9, [8, 9, 13, 255]);
  rect(img, 48, 20, 4, 10, [7, 8, 12, 255]);

  const accent = kind === "angry" ? [238, 47, 74, 220] : [45, 223, 255, 210];
  const rune = kind === "angry" ? [154, 31, 242, 178] : [117, 62, 244, 178];

  rect(img, 4, 5, 3, 2, accent);
  rect(img, 11, 5, 3, 2, accent);
  line(img, 20, 16, 42, 16, [65, 78, 107, 150], 1);
  line(img, 21, 19, 41, 19, [28, 35, 60, 150], 1);
  line(img, 23, 14, 31, 22, rune, 1);
  line(img, 31, 22, 40, 14, rune, 1);

  if (kind === "tame") {
    rect(img, 14, 8, 9, 2, [30, 211, 255, 230]);
    rect(img, 15, 10, 7, 1, [141, 78, 255, 210]);
  }

  if (kind === "angry") {
    line(img, 3, 4, 7, 3, [255, 59, 84, 240], 1);
    line(img, 10, 3, 14, 4, [255, 59, 84, 240], 1);
  }

  for (let x = 1; x < 63; x += 6) {
    setPixel(img, x, 30, [35, 194, 255, 95]);
  }

  return img;
}

writePng(DATA_PACK_ICON, makePackIcon());
mkdirSync(dirname(RESOURCE_PACK_ICON), { recursive: true });
copyFileSync(DATA_PACK_ICON, RESOURCE_PACK_ICON);

const wolfTextures = [
  ["wolf_black.png", "wild"],
  ["wolf_black_tame.png", "tame"],
  ["wolf_black_angry.png", "angry"],
  ["wolf.png", "wild"],
  ["wolf_tame.png", "tame"],
  ["wolf_angry.png", "angry"],
];

for (const [file, kind] of wolfTextures) {
  writePng(`${WOLF_DIR}/${file}`, makeWolfTexture(kind));
}

console.log(`Generated ${DATA_PACK_ICON}`);
console.log(`Generated ${RESOURCE_PACK_ICON}`);
for (const [file] of wolfTextures) console.log(`Generated ${WOLF_DIR}/${file}`);
