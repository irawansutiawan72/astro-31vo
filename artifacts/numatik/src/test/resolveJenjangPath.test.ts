import assert from "node:assert/strict";
import test from "node:test";
import { resolveJenjangPath } from "../lib/resolveJenjangPath.ts";

test("prioritizes special SD paths before general jenjang prefixes", () => {
  assert.equal(
    resolveJenjangPath("/buku-animasi-matematika/sd/kelas-5/g5-cube-net", "sd"),
    "/sd/buku-animasi/kelas-5/g5-cube-net",
  );
  assert.equal(
    resolveJenjangPath("/tka/sd/soal-pembahasan-2025-2026", "sd"),
    "/sd/tka/soal-pembahasan-2025-2026",
  );
});

test("maps legacy SD menu roots to canonical SD prefixes", () => {
  assert.equal(resolveJenjangPath("/lkpd/sd", "sd"), "/sd/lkpd");
  assert.equal(resolveJenjangPath("/bank-soal/sd", "sd"), "/sd/bank-soal");
  assert.equal(resolveJenjangPath("/uji-mandiri/sd", "sd"), "/sd/uji-mandiri");
  assert.equal(
    resolveJenjangPath("/tugas-latihan-mandiri/sd", "sd"),
    "/sd/tugas-latihan-mandiri",
  );
});

test("maps menu roots for SMP and SMA without duplicating jenjang prefixes", () => {
  assert.equal(
    resolveJenjangPath("/buku-animasi-matematika/bilangan-bulat", "smp"),
    "/smp/buku-animasi/bilangan-bulat",
  );
  assert.equal(
    resolveJenjangPath("/lkpd/spldv/metode-grafik", "smp"),
    "/smp/lkpd/spldv/metode-grafik",
  );
  assert.equal(
    resolveJenjangPath("/buku-animasi-matematika/eksponen-dan-logaritma", "sma"),
    "/sma/buku-animasi/eksponen-dan-logaritma",
  );
});
