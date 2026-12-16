// Interpolasi linier antara tetangga terdekat yang diketahui.
export function linear(values) {
  return values.map((value, i) => {
    if (value !== null) return value;
    let left = i - 1;
    let right = i + 1;
    while (left >= 0 && values[left] === null) left -= 1;
    while (right < values.length && values[right] === null) right += 1;
    if (left < 0) return values[right];
    if (right >= values.length) return values[left];
    return (
      values[left] +
      ((values[right] - values[left]) * (i - left)) / (right - left)
    );
  });
}

// Rata-rata bergerak: rerata nilai diketahui dalam jendela ±radius (melebar bila kosong).
export function movingAverage(values, radius = 3) {
  return values.map((value, i) => {
    if (value !== null) return value;
    for (let r = radius; r < values.length; r += 1) {
      const known = values
        .slice(Math.max(0, i - r), i + r + 1)
        .filter((v) => v !== null);
      if (known.length) return known.reduce((a, b) => a + b, 0) / known.length;
    }
    return null;
  });
}

export const METHODS = {
  linear: { label: "Interpolasi linier", fill: linear },
  movingAverage: { label: "Rata-rata bergerak", fill: movingAverage },
};

export function imputeRows(rows, method) {
  const filled = rows.map((row) => ({ ...row, imputed: [] }));
  ["temp", "wt", "sm", "rf"].forEach((key) => {
    METHODS[method].fill(rows.map((r) => r[key])).forEach((value, i) => {
      if (rows[i][key] === null) filled[i].imputed.push(key);
      filled[i][key] = value;
    });
  });
  return filled;
}
