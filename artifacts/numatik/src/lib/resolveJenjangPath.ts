import type { JenjangAktif } from "@/hooks/useJenjang";

const JENJANG_PATHS: Record<string, Partial<Record<JenjangAktif, string>>> = {
  "/buku-animasi-matematika": {
    sma: "/ruang-untuk-guru/sma/buku-animasi",
  },
  "/tugas-latihan-mandiri": {
    sma: "/ruang-untuk-guru/sma/tugas-tugas-latihan-mandiri",
  },
};

export const resolveJenjangPath = (path: string, jenjang: JenjangAktif): string =>
  JENJANG_PATHS[path]?.[jenjang] ?? path;
