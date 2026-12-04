import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { DatabaseSync } from "node:sqlite";
import { webcrypto } from "node:crypto";
import { onRequestPost as start } from "./mulai.ts";
import { onRequestPost as answer } from "./jawab.ts";
import { onRequestPost as violation } from "./pelanggaran.ts";
import { onRequestPost as submit } from "./submit.ts";
import { onRequestPost as status } from "./status.ts";

globalThis.crypto ??= webcrypto;

const clientId =
  "671247982933-b08s3havshvpnf1mhs1dm5iimm6s341l.apps.googleusercontent.com";
const encode = (value) => Buffer.from(value).toString("base64url");
const keyPair = await crypto.subtle.generateKey(
  {
    name: "RSASSA-PKCS1-v1_5",
    modulusLength: 2048,
    publicExponent: new Uint8Array([1, 0, 1]),
    hash: "SHA-256",
  },
  true,
  ["sign", "verify"],
);
const publicJwk = {
  ...(await crypto.subtle.exportKey("jwk", keyPair.publicKey)),
  kid: "test-key",
  alg: "RS256",
  use: "sig",
};
let originalFetch;
let originalDateNow;
let now;
let appsScriptSucceeds = true;
let appsScriptCalls = 0;

before(() => {
  originalFetch = globalThis.fetch;
  originalDateNow = Date.now;
});

after(() => {
  globalThis.fetch = originalFetch;
  Date.now = originalDateNow;
});

const signInToken = async () => {
  const header = encode(
    JSON.stringify({ alg: "RS256", kid: publicJwk.kid, typ: "JWT" }),
  );
  const claims = encode(
    JSON.stringify({
      iss: "https://accounts.google.com",
      aud: clientId,
      exp: Math.floor(now / 1000) + 3600,
      email: "student@example.com",
      email_verified: true,
    }),
  );
  const input = `${header}.${claims}`;
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    keyPair.privateKey,
    new TextEncoder().encode(input),
  );
  return `${input}.${Buffer.from(signature).toString("base64url")}`;
};

const createHarness = () => {
  now = originalDateNow();
  Date.now = () => now;
  appsScriptSucceeds = true;
  appsScriptCalls = 0;

  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(`
    CREATE TABLE sesi (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL,
      nama TEXT NOT NULL,
      sekolah TEXT NOT NULL,
      kelas TEXT NOT NULL,
      paket INTEGER NOT NULL,
      token_hash TEXT NOT NULL,
      mulai INTEGER NOT NULL,
      batas INTEGER NOT NULL,
      jawaban TEXT NOT NULL DEFAULT '{}',
      pelanggaran INTEGER NOT NULL DEFAULT 0,
      submit INTEGER,
      alasan TEXT,
      benar INTEGER,
      salah INTEGER,
      kosong INTEGER,
      skor REAL,
      terkirim INTEGER NOT NULL DEFAULT 0,
      UNIQUE(email, paket)
    );
    CREATE TABLE log_pelanggaran (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sesi_id TEXT NOT NULL,
      jenis TEXT NOT NULL,
      waktu INTEGER NOT NULL
    );
    CREATE TABLE kunci (
      paket INTEGER NOT NULL,
      nomor INTEGER NOT NULL,
      jawaban INTEGER NOT NULL,
      PRIMARY KEY(paket, nomor)
    );
  `);
  const insertKey = sqlite.prepare(
    "INSERT INTO kunci (paket, nomor, jawaban) VALUES (?, ?, ?)",
  );
  for (const pack of [1, 2]) {
    for (let number = 1; number <= 30; number += 1)
      insertKey.run(pack, number, 0);
  }

  const db = {
    prepare(query) {
      let values = [];
      return {
        bind(...parameters) {
          values = parameters;
          return this;
        },
        async first() {
          return sqlite.prepare(query).get(...values) ?? null;
        },
        async all() {
          const results = sqlite.prepare(query).all(...values);
          return { results, success: true, meta: { changes: 0 } };
        },
        async run() {
          const result = sqlite.prepare(query).run(...values);
          return { success: true, meta: { changes: Number(result.changes) } };
        },
      };
    },
    async batch(statements) {
      sqlite.exec("BEGIN");
      try {
        const results = await Promise.all(
          statements.map((statement) => statement.run()),
        );
        sqlite.exec("COMMIT");
        return results;
      } catch (error) {
        sqlite.exec("ROLLBACK");
        throw error;
      }
    },
  };

  globalThis.fetch = async (input) => {
    const url = String(input);
    if (url === "https://www.googleapis.com/oauth2/v3/certs") {
      return Response.json(
        { keys: [publicJwk] },
        {
          headers: { "Cache-Control": "public, max-age=3600" },
        },
      );
    }
    if (url === "https://apps-script.example/submit") {
      appsScriptCalls += 1;
      return appsScriptSucceeds
        ? Response.json({ ok: true })
        : Response.json({ ok: false }, { status: 503 });
    }
    throw new Error(`Unexpected fetch URL: ${url}`);
  };

  return {
    sqlite,
    db,
    env: {
      DB: db,
      APPS_SCRIPT_URL: "https://apps-script.example/submit",
      APPS_SCRIPT_SECRET: "test-secret",
    },
  };
};

const contextFor = (harness, payload, pending = []) => ({
  request: new Request("https://numatik.test/api/tka", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }),
  env: harness.env,
  waitUntil(promise) {
    pending.push(promise);
  },
});

const call = async (handler, harness, payload, pending = []) => {
  const response = await handler(contextFor(harness, payload, pending));
  return { response, body: await response.json() };
};

const drain = async (pending) => {
  while (pending.length) await Promise.all(pending.splice(0));
};

const startSession = async (harness, paket = 1, pending = []) => {
  const idToken = await signInToken();
  const { response, body } = await call(
    start,
    harness,
    { idToken, nama: "Siswa", sekolah: "Sekolah", kelas: "12", paket },
    pending,
  );
  assert.ok(response.status === 200 || response.status === 201);
  return body;
};

const close = (harness) => harness.sqlite.close();

test("mulai membuat sesi dengan token yang tidak disimpan mentah", async () => {
  const harness = createHarness();
  try {
    const pending = [];
    const session = await startSession(harness, 1, pending);
    await drain(pending);
    const stored = await harness.db
      .prepare("SELECT * FROM sesi WHERE id = ?")
      .bind(session.sesiId)
      .first();
    assert.equal(session.batas - session.mulai, 75 * 60 * 1000);
    assert.equal(session.dilanjutkan, false);
    assert.equal(stored.token_hash.length, 64);
    assert.notEqual(stored.token_hash, session.token);
    assert.equal(session.pelanggaran, 0);
  } finally {
    close(harness);
  }
});

test("mulai melanjutkan sesi dan mengganti token tanpa menghapus jawaban", async () => {
  const harness = createHarness();
  try {
    const first = await startSession(harness);
    const saved = await call(answer, harness, {
      sesiId: first.sesiId,
      token: first.token,
      nomor: 3,
      jawaban: 2,
    });
    assert.equal(saved.response.status, 200);

    const resumed = await startSession(harness);
    assert.equal(resumed.sesiId, first.sesiId);
    assert.equal(resumed.dilanjutkan, true);
    assert.notEqual(resumed.token, first.token);
    assert.deepEqual(resumed.jawaban, { 3: 2 });
    const stale = await call(status, harness, {
      sesiId: first.sesiId,
      token: first.token,
    });
    assert.equal(stale.response.status, 401);
  } finally {
    close(harness);
  }
});

test("melanjutkan sesi dicatat sebagai pelanggaran khusus", async () => {
  const harness = createHarness();
  try {
    const session = await startSession(harness);
    now += 3_500;
    const resumedViolation = await call(violation, harness, {
      sesiId: session.sesiId,
      token: session.token,
      jenis: "lanjut_sesi",
    });
    assert.equal(resumedViolation.response.status, 200);
    assert.deepEqual(resumedViolation.body, {
      pelanggaran: 1,
      tercatat: true,
    });
    const log = await harness.db
      .prepare("SELECT jenis FROM log_pelanggaran WHERE sesi_id = ?")
      .bind(session.sesiId)
      .first();
    assert.equal(log.jenis, "lanjut_sesi");
  } finally {
    close(harness);
  }
});

test("jawab menyimpan opsi secara atomik dan status hanya mengembalikan jawaban", async () => {
  const harness = createHarness();
  try {
    const session = await startSession(harness);
    const saved = await call(answer, harness, {
      sesiId: session.sesiId,
      token: session.token,
      nomor: 30,
      jawaban: 3,
    });
    assert.deepEqual(saved.body, { tersimpan: true });
    const current = await call(status, harness, {
      sesiId: session.sesiId,
      token: session.token,
    });
    assert.deepEqual(current.body.jawaban, { 30: 3 });
    assert.equal(current.body.hasil, null);
  } finally {
    close(harness);
  }
});

test("pelanggaran ketiga menghitung skor dan mengirim hasil ringkas", async () => {
  const harness = createHarness();
  try {
    const session = await startSession(harness);
    for (let count = 1; count <= 3; count += 1) {
      now += 3_001;
      const { response, body } = await call(violation, harness, {
        sesiId: session.sesiId,
        token: session.token,
        jenis: "pindah_tab",
      });
      assert.equal(response.status, 200);
      if (count < 3) assert.equal(body.pelanggaran, count);
      else {
        assert.deepEqual(Object.keys(body).sort(), [
          "benar",
          "kosong",
          "salah",
          "skor",
        ]);
        assert.equal(body.skor, 0);
      }
    }
    const savedCount = await harness.db
      .prepare(
        "SELECT COUNT(*) AS count FROM log_pelanggaran WHERE sesi_id = ?",
      )
      .bind(session.sesiId)
      .first();
    assert.equal(savedCount.count, 3);
  } finally {
    close(harness);
  }
});

test("pelanggaran beruntun dalam tiga detik tidak dihitung dua kali", async () => {
  const harness = createHarness();
  try {
    const session = await startSession(harness);
    const payload = {
      sesiId: session.sesiId,
      token: session.token,
      jenis: "pindah_tab",
    };
    const first = await call(violation, harness, payload);
    const burst = await call(violation, harness, payload);
    assert.equal(first.body.pelanggaran, 1);
    assert.equal(burst.body.pelanggaran, 1);
    assert.equal(burst.body.tercatat, false);

    now += 3_000;
    const afterCooldown = await call(violation, harness, payload);
    assert.equal(afterCooldown.body.pelanggaran, 2);
    assert.equal(afterCooldown.body.tercatat, true);
  } finally {
    close(harness);
  }
});

test("submit berulang idempoten dan tidak mengungkapkan kunci jawaban", async () => {
  const harness = createHarness();
  try {
    const session = await startSession(harness);
    await call(answer, harness, {
      sesiId: session.sesiId,
      token: session.token,
      nomor: 1,
      jawaban: 0,
    });
    const first = await call(submit, harness, {
      sesiId: session.sesiId,
      token: session.token,
    });
    const second = await call(submit, harness, {
      sesiId: session.sesiId,
      token: session.token,
    });
    assert.deepEqual(first.body, {
      skor: 3.33,
      benar: 1,
      salah: 0,
      kosong: 29,
    });
    assert.deepEqual(second.body, first.body);
    assert.deepEqual(Object.keys(second.body).sort(), [
      "benar",
      "kosong",
      "salah",
      "skor",
    ]);
  } finally {
    close(harness);
  }
});

test("status menyelesaikan sesi kedaluwarsa setelah masa toleransi", async () => {
  const harness = createHarness();
  try {
    const session = await startSession(harness);
    now = session.batas + 15_001;
    const pending = [];
    const result = await call(
      status,
      harness,
      { sesiId: session.sesiId, token: session.token },
      pending,
    );
    await drain(pending);
    assert.equal(result.body.sudahSubmit, true);
    assert.deepEqual(result.body.hasil, {
      skor: 0,
      benar: 0,
      salah: 0,
      kosong: 30,
    });
  } finally {
    close(harness);
  }
});

test("token sesi yang salah ditolak", async () => {
  const harness = createHarness();
  try {
    const session = await startSession(harness);
    const result = await call(status, harness, {
      sesiId: session.sesiId,
      token: "0".repeat(64),
    });
    assert.equal(result.response.status, 401);
  } finally {
    close(harness);
  }
});

test("Apps Script gagal tidak menandai hasil terkirim dan dicoba ulang", async () => {
  const harness = createHarness();
  try {
    const session = await startSession(harness);
    appsScriptSucceeds = false;
    const pending = [];
    await call(
      submit,
      harness,
      { sesiId: session.sesiId, token: session.token },
      pending,
    );
    await drain(pending);
    let stored = await harness.db
      .prepare("SELECT terkirim FROM sesi WHERE id = ?")
      .bind(session.sesiId)
      .first();
    assert.equal(stored.terkirim, 0);
    assert.ok(appsScriptCalls > 0);

    appsScriptSucceeds = true;
    const retryPending = [];
    await call(
      start,
      harness,
      {
        idToken: await signInToken(),
        nama: "Siswa",
        sekolah: "Sekolah",
        kelas: "12",
        paket: 2,
      },
      retryPending,
    );
    await drain(retryPending);
    stored = await harness.db
      .prepare("SELECT terkirim FROM sesi WHERE id = ?")
      .bind(session.sesiId)
      .first();
    assert.equal(stored.terkirim, 1);
  } finally {
    close(harness);
  }
});
