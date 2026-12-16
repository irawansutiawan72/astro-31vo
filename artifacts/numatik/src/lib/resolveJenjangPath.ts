import type { JenjangAktif } from "@/hooks/useJenjang";

const JENJANG_PATHS: Record<string, Partial<Record<JenjangAktif, string>>> = {
  "/buku-animasi-matematika": {
    sma: "/ruang-untuk-guru/sma/buku-animasi",
  },
  "/tugas-latihan-mandiri": {
    sma: "/ruang-untuk-guru/sma/tugas-tugas-latihan-mandiri",
  },
  "/tka": {
    sma: "/tka/sma-soal-asli-2025",
  },
  "/uji-mandiri": {
    sma: "/ruang-untuk-guru/sma/intensif-utbk-snbt",
  },
  "/bank-soal": {
    sma: "/ruang-untuk-guru/sma/persiapan-ujian-mandiri-ptn",
  },
  "/lkpd": {
    sma: "/ruang-untuk-guru/sma/lkpd",
  },
};

export const resolveJenjangPath = (path: string, jenjang: JenjangAktif): string =>
  JENJANG_PATHS[path]?.[jenjang] ?? path;
