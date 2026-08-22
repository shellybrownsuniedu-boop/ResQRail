// Deterministic pseudo-random number generation utilities.
// Given the same seed string, these functions always produce the same
// sequence of "random" values - this is how every PNR produces a unique
// but stable (repeatable) result without ever hardcoding values.

export function hashStringToSeed(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return Math.abs(hash) || 1
}

// mulberry32 - small, fast, well-distributed PRNG
export function mulberry32(seed) {
  let a = seed
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function createRng(seedStr) {
  const seed = hashStringToSeed(String(seedStr))
  return mulberry32(seed)
}

export function randInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min
}

export function randFloat(rng, min, max, decimals = 1) {
  const val = rng() * (max - min) + min
  return Number(val.toFixed(decimals))
}

export function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)]
}

export function pickUnique(rng, arr, count) {
  const pool = [...arr]
  const result = []
  for (let i = 0; i < count && pool.length > 0; i++) {
    const idx = Math.floor(rng() * pool.length)
    result.push(pool[idx])
    pool.splice(idx, 1)
  }
  return result
}

export function shuffle(rng, arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
