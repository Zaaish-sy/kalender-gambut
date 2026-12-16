export const VARIABLES = [
  { key: "wt", label: "Muka air tanah (m)", digits: 3 },
  { key: "sm", label: "Kelembapan tanah", digits: 1 },
  { key: "rf", label: "Curah hujan", digits: 4 },
  { key: "temp", label: "Suhu permukaan (°C)", digits: 1 },
];

// CSV memakai koma desimal yang diapit tanda kutip.
const toNumber = (text) => {
  const clean = (text ?? "").replace(/"/g, "").trim().replace(",", ".");
  return clean === "" || Number.isNaN(Number(clean)) ? null : Number(clean);
};

export function parseCsv(text) {
  const [, ...lines] = text
    .split(/[\r\n]+/)
    .filter((line) => line.trim() !== "");
  return lines.map((line) => {
    // Pisah pada koma yang berada di luar tanda kutip.
    const [day, temp, wt, sm, rf] = line
      .split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/)
      .map(toNumber);
    return { day, temp, wt, sm, rf };
  });
}
