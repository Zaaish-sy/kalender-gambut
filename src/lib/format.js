export const format = (value, digits) =>
  value === null
    ? "–"
    : value.toLocaleString("id-ID", {
        maximumFractionDigits: digits,
        minimumFractionDigits: digits,
      });
