import type { JenjangAktif } from "@/hooks/useJenjang";

const JENJANG_PATHS: Record<string, Partial<Record<JenjangAktif, string>>> = {
  "/buku-animasi-matematika": {
    sma: "/sma/buku-animasi",
  },
  "/tugas-latihan-mandiri": {
    sd: "/sd/tugas-latihan-mandiri",
    sma: "/sma/tugas-latihan-mandiri",
  },
  "/tka": {
    sma: "/tka/sma-soal-asli-2025",
  },
  "/uji-mandiri": {
    sd: "/sd/uji-mandiri",
    sma: "/sma/intensif-utbk-snbt",
  },
  "/bank-soal": {
    sd: "/sd/bank-soal",
    sma: "/sma/persiapan-ujian-mandiri-ptn",
  },
  "/lkpd": {
    sd: "/sd/lkpd",
    sma: "/sma/lkpd",
  },
};

export const resolveJenjangPath = (path: string, jenjang: JenjangAktif): string =>
  JENJANG_PATHS[path]?.[jenjang] ?? path;
