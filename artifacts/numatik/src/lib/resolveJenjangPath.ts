import type { JenjangAktif } from "@/hooks/useJenjang";
import { JENJANG_MENU_PREFIXES } from "@/lib/routePrefix";

const atSegmentBoundary = (path: string, prefix: string) =>
  path === prefix || path.startsWith(`${prefix}/`);

export const resolveJenjangPath = (path: string, jenjang: JenjangAktif): string => {
  const mappings = JENJANG_MENU_PREFIXES[jenjang];
  for (const [oldPrefix, newPrefix] of Object.entries(mappings)) {
    if (atSegmentBoundary(path, oldPrefix)) {
      return `${newPrefix}${path.slice(oldPrefix.length)}`;
    }
  }

  if (path.startsWith("/buku-animasi-matematika/sd/")) {
    return `${JENJANG_MENU_PREFIXES.sd["/buku-animasi-matematika"]}${path.slice("/buku-animasi-matematika/sd".length)}`;
  }
  if (path.startsWith("/ruang-untuk-guru/sma/buku-animasi")) {
    return path.replace(
      "/ruang-untuk-guru/sma/buku-animasi",
      JENJANG_MENU_PREFIXES.sma["/buku-animasi-matematika"],
    );
  }
  if (path.startsWith("/ruang-untuk-guru/sma/tugas-tugas-latihan-mandiri")) {
    return path.replace(
      "/ruang-untuk-guru/sma/tugas-tugas-latihan-mandiri",
      JENJANG_MENU_PREFIXES.sma["/tugas-latihan-mandiri"],
    );
  }
  if (path.startsWith("/ruang-untuk-guru/sma/lkpd")) {
    return path.replace(
      "/ruang-untuk-guru/sma/lkpd",
      JENJANG_MENU_PREFIXES.sma["/lkpd"],
    );
  }
  if (path.startsWith("/ruang-untuk-guru/sma/intensif-utbk-snbt")) {
    return path.replace(
      "/ruang-untuk-guru/sma/intensif-utbk-snbt",
      JENJANG_MENU_PREFIXES.sma["/uji-mandiri"],
    );
  }
  if (path.startsWith("/ruang-untuk-guru/sma/persiapan-ujian-mandiri-ptn")) {
    return path.replace(
      "/ruang-untuk-guru/sma/persiapan-ujian-mandiri-ptn",
      JENJANG_MENU_PREFIXES.sma["/bank-soal"],
    );
  }
  return path;
};
