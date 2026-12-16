// Regresi linier kuadrat terkecil pada N titik terakhir, diteruskan h langkah.
export function forecast(values, window = 14, horizon = 4) {
  const recent = values.slice(-window);
  const meanX = (recent.length - 1) / 2;
  const meanY = recent.reduce((a, b) => a + b, 0) / recent.length;
  let top = 0;
  let bottom = 0;
  recent.forEach((y, x) => {
    top += (x - meanX) * (y - meanY);
    bottom += (x - meanX) ** 2;
  });
  const slope = top / bottom;
  return Array.from(
    { length: horizon },
    (_, k) => meanY + slope * (recent.length + k - meanX),
  );
}
