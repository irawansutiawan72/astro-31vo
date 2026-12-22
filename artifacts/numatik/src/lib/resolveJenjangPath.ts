import type { JenjangAktif } from "../hooks/useJenjang.ts";
import { JENJANG_MENU_PREFIXES } from "./routePrefix.ts";

const atSegmentBoundary = (path: string, prefix: string) =>
  path === prefix || path.startsWith(`${prefix}/`);

export const resolveJenjangPath = (path: string, jenjang: JenjangAktif): string => {
  const specialMappings: ReadonlyArray<readonly [string, string]> = [
    ["/buku-animasi-matematika/sd", "/sd/buku-animasi"],
    ["/tka/sd", "/sd/tka"],
    ["/lkpd/sd", "/sd/lkpd"],
    ["/bank-soal/sd", "/sd/bank-soal"],
    ["/uji-mandiri/sd", "/sd/uji-mandiri"],
    ["/tugas-latihan-mandiri/sd", "/sd/tugas-latihan-mandiri"],
    ["/numatik-gamez/sd", "/sd/numatik-gamez"],
    ["/numatik-gamez/sma", "/sma/numatik-gamez"],
    ["/ruang-untuk-guru/sma/buku-animasi", "/sma/buku-animasi"],
    ["/ruang-untuk-guru/sma/tugas-tugas-latihan-mandiri", "/sma/tugas-latihan-mandiri"],
    ["/ruang-untuk-guru/sma/lkpd", "/sma/lkpd"],
    ["/ruang-untuk-guru/sma/intensif-utbk-snbt", "/sma/intensif-utbk-snbt"],
    ["/ruang-untuk-guru/sma/persiapan-ujian-mandiri-ptn", "/sma/persiapan-ujian-mandiri-ptn"],
  ];

  for (const [oldPrefix, newPrefix] of specialMappings) {
    if (atSegmentBoundary(path, oldPrefix)) {
      return `${newPrefix}${path.slice(oldPrefix.length)}`;
    }
  }

  const mappings = JENJANG_MENU_PREFIXES[jenjang];
  for (const [oldPrefix, newPrefix] of Object.entries(mappings)) {
    if (atSegmentBoundary(path, oldPrefix)) {
      return `${newPrefix}${path.slice(oldPrefix.length)}`;
    }
  }

  for (const prefix of ["/sd/", "/smp/", "/sma/"]) {
    if (path.startsWith(prefix)) return path;
  }

  return path;
};
