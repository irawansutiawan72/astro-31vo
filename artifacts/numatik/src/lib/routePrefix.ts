export type JenjangPrefix = "sd" | "smp" | "sma";

export const JENJANG_MENU_PREFIXES: Record<
  JenjangPrefix,
  Record<string, string>
> = {
  sd: {
    "/buku-animasi-matematika": "/sd/buku-animasi",
    "/tka": "/sd/tka",
    "/ruang-untuk-guru/kokulikuler": "/sd/kokurikuler",
    "/lkpd": "/sd/lkpd",
    "/video-pembelajaran": "/sd/video-pembelajaran",
    "/tugas-latihan-mandiri": "/sd/tugas-latihan-mandiri",
    "/numatik-gamez": "/sd/numatik-gamez",
    "/olimpiade": "/sd/olimpiade",
    "/uji-mandiri": "/sd/uji-mandiri",
    "/bank-soal": "/sd/bank-soal",
  },
  smp: {
    "/buku-animasi-matematika": "/smp/buku-animasi",
    "/tka": "/smp/tka",
    "/ruang-untuk-guru/kokulikuler": "/smp/kokurikuler",
    "/lkpd": "/smp/lkpd",
    "/video-pembelajaran": "/smp/video-pembelajaran",
    "/tugas-latihan-mandiri": "/smp/tugas-latihan-mandiri",
    "/numatik-gamez": "/smp/numatik-gamez",
    "/olimpiade": "/smp/olimpiade",
    "/uji-mandiri": "/smp/uji-mandiri",
    "/bank-soal": "/smp/bank-soal",
  },
  sma: {
    "/buku-animasi-matematika": "/sma/buku-animasi",
    "/tka": "/sma/tka",
    "/ruang-untuk-guru/kokulikuler": "/sma/kokurikuler",
    "/lkpd": "/sma/lkpd",
    "/video-pembelajaran": "/sma/video-pembelajaran",
    "/tugas-latihan-mandiri": "/sma/tugas-latihan-mandiri",
    "/numatik-gamez": "/sma/numatik-gamez",
    "/olimpiade": "/sma/olimpiade",
    "/uji-mandiri": "/sma/intensif-utbk-snbt",
    "/bank-soal": "/sma/persiapan-ujian-mandiri-ptn",
  },
};

export const ROUTE_PREFIX_MIGRATION = [
  ["/ruang-untuk-guru/sma/buku-animasi", "/sma/buku-animasi"],
  ["/ruang-untuk-guru/sma/tugas-tugas-latihan-mandiri", "/sma/tugas-latihan-mandiri"],
  ["/ruang-untuk-guru/sma/lkpd", "/sma/lkpd"],
  ["/ruang-untuk-guru/sma/olimpiade", "/sma/olimpiade"],
  ["/ruang-untuk-guru/sma/intensif-utbk-snbt", "/sma/intensif-utbk-snbt"],
  ["/ruang-untuk-guru/sma/tes-kemampuan-akademik", "/sma/tka"],
  ["/ruang-untuk-guru/sma/persiapan-ujian-mandiri-ptn", "/sma/persiapan-ujian-mandiri-ptn"],
  ["/buku-animasi-matematika/sd", "/sd/buku-animasi"],
  ["/tugas-latihan-mandiri/sd", "/sd/tugas-latihan-mandiri"],
  ["/lkpd/sd", "/sd/lkpd"],
  ["/bank-soal/sd", "/sd/bank-soal"],
  ["/uji-mandiri/sd", "/sd/uji-mandiri"],
  ["/numatik-gamez/sd", "/sd/numatik-gamez"],
  ["/numatik-gamez/sma", "/sma/numatik-gamez"],
  ["/tka/sd", "/sd/tka"],
  ["/ruang-untuk-guru/sd", "/ruang-untuk-guru"],
] as const;
