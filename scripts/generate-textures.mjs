/**
 * Gera as texturas de fundo (água, terra, fogo, ar) em public/textures/.
 * Cada arquivo é um ladrilho sem emendas, só com canal alfa: serve de `mask-image`,
 * e a cor vem da paleta em globals.css.
 *
 * Uso: node scripts/generate-textures.mjs
 */
import { mkdir } from 'node:fs/promises'
import sharp from 'sharp'

const SIZE = 640

const hash = (x, y, seed) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}

const mod = (n, m) => ((n % m) + m) % m
const smooth = (t) => t * t * t * (t * (t * 6 - 15) + 10)
const lerp = (a, b, t) => a + (b - a) * t
const clamp = (v) => Math.min(1, Math.max(0, v))
const step = (a, b, v) => smooth(clamp((v - a) / (b - a)))

/** Ruído de valor periódico: (u, v) em [0,1), com px × py células, então o ladrilho fecha. */
const noise = (u, v, px, py, seed) => {
  const x = u * px
  const y = v * py
  const x0 = Math.floor(x)
  const y0 = Math.floor(y)
  const tx = smooth(x - x0)
  const ty = smooth(y - y0)
  const at = (i, j) => hash(mod(i, px), mod(j, py), seed)
  return lerp(
    lerp(at(x0, y0), at(x0 + 1, y0), tx),
    lerp(at(x0, y0 + 1), at(x0 + 1, y0 + 1), tx),
    ty,
  )
}

const fbm = (u, v, px, py, seed, octaves = 5) => {
  let sum = 0
  let amp = 0.5
  let total = 0
  for (let o = 0; o < octaves; o++) {
    sum += amp * noise(u, v, px << o, py << o, seed + o * 17)
    total += amp
    amp *= 0.5
  }
  return sum / total
}

/** Distâncias aos dois pontos mais próximos (Worley) numa grade periódica n × n. */
const worley = (u, v, n, seed) => {
  const x = u * n
  const y = v * n
  const cx = Math.floor(x)
  const cy = Math.floor(y)
  let f1 = 9
  let f2 = 9
  for (let j = -2; j <= 2; j++) {
    for (let i = -2; i <= 2; i++) {
      const gx = cx + i
      const gy = cy + j
      const px = gx + hash(mod(gx, n), mod(gy, n), seed)
      const py = gy + hash(mod(gx, n), mod(gy, n), seed + 1)
      const d = Math.hypot(px - x, py - y)
      if (d < f1) {
        f2 = f1
        f1 = d
      } else if (d < f2) f2 = d
    }
  }
  return [f1, f2]
}

const textures = {
  // Reflexos de luz no fundo de um rio (cáusticas): redes onduladas e macias.
  agua: (u, v) => {
    const net = (n, seed, warp) => {
      const du = (fbm(u, v, 4, 4, seed + 2, 4) - 0.5) * warp
      const dv = (fbm(u, v, 4, 4, seed + 3, 4) - 0.5) * warp
      const [f1, f2] = worley(u + du, v + dv, n, seed)
      return Math.pow(1 - clamp((f2 - f1) / 0.6), 3.5)
    }
    return clamp(net(5, 11, 0.22) * 0.85 + net(9, 41, 0.16) * 0.35)
  },
  // Chão de barro rachado, com grãos.
  terra: (u, v) => {
    const du = (fbm(u, v, 12, 12, 5, 4) - 0.5) * 0.07
    const dv = (fbm(u, v, 12, 12, 6, 4) - 0.5) * 0.07
    const [f1, f2] = worley(u + du, v + dv, 6, 71)
    const crack = 1 - step(0.01, 0.09, f2 - f1)
    const [g1, g2] = worley(u + du * 2, v + dv * 2, 17, 91)
    const fissure = (1 - step(0.0, 0.07, g2 - g1)) * step(0.45, 0.7, fbm(u, v, 5, 5, 8))
    const soil = fbm(u, v, 8, 8, 21, 6)
    const grain = step(0.7, 0.92, noise(u, v, 160, 160, 33))
    return clamp(crack * 0.9 + fissure * 0.45 + step(0.35, 0.8, soil) * 0.3 + grain * 0.35)
  },
  // Línguas de fogo subindo: ruído em cristas, esticado na vertical.
  fogo: (u, v) => {
    const du = (fbm(u, v, 3, 3, 101, 5) - 0.5) * 0.35
    const dv = (fbm(u, v, 3, 3, 102, 5) - 0.5) * 0.2
    const ridge = (px, py, seed) => 1 - Math.abs(fbm(u + du, v + dv, px, py, seed, 5) * 2 - 1)
    const tongues = Math.pow(ridge(7, 2, 111), 5)
    const wisps = Math.pow(ridge(14, 4, 131), 6)
    const heat = step(0.3, 0.75, fbm(u + du, v + dv, 4, 3, 141, 4))
    return clamp((tongues * 0.85 + wisps * 0.45) * (0.35 + heat * 0.65) + heat * 0.12)
  },
  // Nuvens finas levadas pelo vento.
  ar: (u, v) => {
    const du = (fbm(u, v, 3, 3, 201, 5) - 0.5) * 0.45
    const dv = (fbm(u, v, 3, 3, 202, 5) - 0.5) * 0.3
    const cloud = fbm(u + du, v + dv, 2, 5, 211, 6)
    const streak = fbm(u + du, v + dv, 3, 14, 231, 4)
    return clamp(step(0.38, 0.78, cloud) * 0.85 + step(0.55, 0.85, streak) * 0.3)
  },
}

const out = new URL('../public/textures/', import.meta.url)
await mkdir(out, { recursive: true })

for (const [name, fn] of Object.entries(textures)) {
  const data = Buffer.alloc(SIZE * SIZE * 4, 255)
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      data[(y * SIZE + x) * 4 + 3] = Math.round(fn(x / SIZE, y / SIZE) * 255)
    }
  }
  const { size } = await sharp(data, { raw: { width: SIZE, height: SIZE, channels: 4 } })
    .webp({ quality: 40, alphaQuality: 60, effort: 6 })
    .toFile(new URL(`${name}.webp`, out).pathname)
  console.log(`${name}.webp ${(size / 1024).toFixed(0)} KB`)
}
