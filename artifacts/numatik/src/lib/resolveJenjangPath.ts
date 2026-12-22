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

  if (path.startsWith("/buku-animasi-matematika/sd")) {
    return path.replace("/buku-animasi-matematika/sd", "/sd/buku-animasi");
  }
  if (path.startsWith("/tka/sd")) {
    return path.replace("/tka/sd", "/sd/tka");
  }
  if (path.startsWith("/numatik-gamez/sd")) {
    return path.replace("/numatik-gamez/sd", "/sd/numatik-gamez");
  }
  if (path.startsWith("/numatik-gamez/sma")) {
    return path.replace("/numatik-gamez/sma", "/sma/numatik-gamez");
  }
  if (path.startsWith("/ruang-untuk-guru/sma/buku-animasi")) {
    return path.replace(
      "/ruang-untuk-guru/sma/buku-animasi",
      "/sma/buku-animasi",
    );
  }
  if (path.startsWith("/ruang-untuk-guru/sma/tugas-tugas-latihan-mandiri")) {
    return path.replace(
      "/ruang-untuk-guru/sma/tugas-tugas-latihan-mandiri",
      "/sma/tugas-latihan-mandiri",
    );
  }
  if (path.startsWith("/ruang-untuk-guru/sma/lkpd")) {
    return path.replace(
      "/ruang-untuk-guru/sma/lkpd",
      "/sma/lkpd",
    );
  }
  if (path.startsWith("/ruang-untuk-guru/sma/intensif-utbk-snbt")) {
    return path.replace(
      "/ruang-untuk-guru/sma/intensif-utbk-snbt",
      "/sma/intensif-utbk-snbt",
    );
  }
  if (path.startsWith("/ruang-untuk-guru/sma/persiapan-ujian-mandiri-ptn")) {
    return path.replace(
      "/ruang-untuk-guru/sma/persiapan-ujian-mandiri-ptn",
      "/sma/persiapan-ujian-mandiri-ptn",
    );
  }
  return path;
};
