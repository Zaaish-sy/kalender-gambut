export const LEVELS = [
  {
    name: "Rendah",
    range: "−0,4 m atau lebih tinggi",
    action: "Pemantauan rutin dan periksa fungsi sensor.",
  },
  {
    name: "Sedang",
    range: "di bawah −0,4 sampai −0,65 m",
    action: "Cek sekat kanal dan tambah frekuensi patroli.",
  },
  {
    name: "Tinggi",
    range: "di bawah −0,65 sampai −0,9 m",
    action: "Lakukan pembasahan, larang pembakaran, siagakan regu.",
  },
  {
    name: "Ekstrem",
    range: "di bawah −0,9 m",
    action:
      "Patroli harian, siapkan sumber air dan pompa, koordinasi dengan BPBD.",
  },
];

export const DRY_SOIL = 40;

const baseLevel = (wt) => {
  if (wt >= -0.4) return 0;
  if (wt >= -0.65) return 1;
  if (wt >= -0.9) return 2;
  return 3;
};

// Naik satu tingkat bila tanah sangat kering dan tidak ada hujan 3 hari terakhir.
export function classify(rows, index) {
  const { wt, sm } = rows[index];
  const rain = rows
    .slice(Math.max(0, index - 2), index + 1)
    .reduce((sum, r) => sum + r.rf, 0);
  const raised = sm < DRY_SOIL && rain === 0;
  return { level: Math.min(3, baseLevel(wt) + (raised ? 1 : 0)), raised };
}

export const classifyWaterTable = baseLevel;
