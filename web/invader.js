// Saved avatar seeds must keep their original FNV-1a and xorshift32 sequence,
// including the draws for cells that the face overrides.
function hash(seed) {
  let value = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    value = Math.imul(value ^ seed.charCodeAt(i), 0x01000193);
  }
  return value >>> 0;
}

export function invaderCells(seed) {
  let state = hash(seed) || 1;
  return Array.from({ length: 7 }, (_, y) => {
    const half = Array.from({ length: 4 }, (_, x) => {
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
      if (y === 3) return true;
      if (y === 2 && x === 2) return false;
      return (state >>> 0) >= 0x80000000;
    });
    return [...half, ...half.slice().reverse()];
  });
}

const inks = ["red", "indigo", "gold", "ink"];

export function invaderInk(seed) {
  return inks[hash(seed + "::ink") % inks.length];
}
