// A tiny seeded random source (mulberry32): the same seed always deals the same
// waves, gulls and clouds, so a screenshot staged from a seed is reproducible.

export function createRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** An integer in [min, max) from the seeded source. */
export function rangeInt(rnd, min, max) {
  return min + Math.floor(rnd() * (max - min));
}

/** A float in [min, max) from the seeded source. */
export function rangeFloat(rnd, min, max) {
  return min + rnd() * (max - min);
}
