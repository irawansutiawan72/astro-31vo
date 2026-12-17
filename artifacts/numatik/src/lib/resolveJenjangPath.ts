import type { JenjangAktif } from "@/hooks/useJenjang";

const JENJANG_PATHS: Record<string, Partial<Record<JenjangAktif, string>>> = {
  "/buku-animasi-matematika": {
    sma: "/ruang-untuk-guru/sma/buku-animasi",
  },
  "/tugas-latihan-mandiri": {
    sd: "/tugas-latihan-mandiri/sd",
    sma: "/ruang-untuk-guru/sma/tugas-tugas-latihan-mandiri",
  },
  "/tka": {
    sma: "/tka/sma-soal-asli-2025",
  },
  "/uji-mandiri": {
    sd: "/uji-mandiri/sd",
    sma: "/ruang-untuk-guru/sma/intensif-utbk-snbt",
  },
  "/bank-soal": {
    sd: "/bank-soal/sd",
    sma: "/ruang-untuk-guru/sma/persiapan-ujian-mandiri-ptn",
  },
  "/lkpd": {
    sd: "/lkpd/sd",
    sma: "/ruang-untuk-guru/sma/lkpd",
  },
};

export const resolveJenjangPath = (path: string, jenjang: JenjangAktif): string =>
  JENJANG_PATHS[path]?.[jenjang] ?? path;
