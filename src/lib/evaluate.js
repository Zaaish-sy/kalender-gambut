import { METHODS } from "./impute.js";

// Generator acak berbiji (mulberry32) agar hasil evaluasi bisa diulang.
function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;

// Sembunyikan 10% nilai diketahui, imputasi, ukur galat; diulang lalu dirata-ratakan.
export function evaluate(values, trials = 30, share = 0.1) {
  const known = values
    .map((v, i) => (v === null ? -1 : i))
    .filter((i) => i >= 0);
  return Object.entries(METHODS).map(([id, { label, fill }]) => {
    const random = seededRandom(42);
    const rmse = [];
    const mape = [];
    for (let t = 0; t < trials; t += 1) {
      const pool = [...known];
      const hidden = Array.from(
        { length: Math.round(known.length * share) },
        () => pool.splice(Math.floor(random() * pool.length), 1)[0],
      );
      const masked = [...values];
      hidden.forEach((i) => {
        masked[i] = null;
      });
      const filled = fill(masked);
      rmse.push(
        Math.sqrt(mean(hidden.map((i) => (filled[i] - values[i]) ** 2))),
      );
      const nonZero = hidden.filter((i) => values[i] !== 0);
      if (nonZero.length) {
        mape.push(
          100 *
            mean(
              nonZero.map((i) => Math.abs((filled[i] - values[i]) / values[i])),
            ),
        );
      }
    }
    return {
      id,
      label,
      rmse: mean(rmse),
      mape: mape.length ? mean(mape) : null,
    };
  });
}
