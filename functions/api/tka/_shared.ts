const GOOGLE_CLIENT_ID =
  "671247982933-b08s3havshvpnf1mhs1dm5iimm6s341l.apps.googleusercontent.com";
const GOOGLE_JWKS_URL = "https://www.googleapis.com/oauth2/v3/certs";
const SESSION_DURATION_MS = 75 * 60 * 1000;
const ANSWER_GRACE_MS = 15 * 1000;
const VIOLATION_COOLDOWN_MS = 3 * 1000;
const QUESTION_COUNT = 30;
const MAINTENANCE_BATCH_SIZE = 5;

export interface D1Result<T = unknown> {
  results?: T[];
  success: boolean;
  meta: { changes: number };
}

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  run(): Promise<D1Result>;
}

export interface D1Database {
  prepare(query: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<D1Result[]>;
}

export interface TkaEnv {
  DB: D1Database;
  APPS_SCRIPT_URL: string;
  APPS_SCRIPT_SECRET: string;
}

export interface TkaContext {
  request: Request;
  env: TkaEnv;
  waitUntil(promise: Promise<unknown>): void;
}

export type Session = {
  id: string;
  email: string;
  nama: string;
  sekolah: string;
  kelas: string;
  paket: number;
  token_hash: string;
  mulai: number;
  batas: number;
  jawaban: string;
  pelanggaran: number;
  submit: number | null;
  alasan: string | null;
  benar: number | null;
  salah: number | null;
  kosong: number | null;
  skor: number | null;
  terkirim: number;
};

type PublicResult = {
  skor: number;
  benar: number;
  salah: number;
  kosong: number;
};

type GoogleJwk = JsonWebKey & { kid?: string; alg?: string; use?: string };

type GoogleClaims = {
  iss?: unknown;
  aud?: unknown;
  azp?: unknown;
  exp?: unknown;
  nbf?: unknown;
  email?: unknown;
  email_verified?: unknown;
};

let jwksCache: { keys: GoogleJwk[]; expiresAt: number } | undefined;

export class HttpError extends Error {
  public readonly status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

export const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

export const methodNotAllowed = () =>
  jsonResponse({ error: "Metode tidak diizinkan." }, 405);

export const requireDatabase = (env: TkaEnv) => {
  if (!env?.DB) throw new HttpError(503, "Basis data ujian tidak tersedia.");
  return env.DB;
};

export const readJson = async (
  request: Request,
): Promise<Record<string, unknown>> => {
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .includes("application/json")
  ) {
    throw new HttpError(415, "Content-Type harus application/json.");
  }
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new HttpError(400, "Isi permintaan tidak valid.");
    }
    return body as Record<string, unknown>;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(400, "JSON tidak valid.");
  }
};

const decodeBase64Url = (value: string) => {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(
    normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="),
  );
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
};

const decodeJsonSegment = <T>(segment: string): T => {
  const bytes = decodeBase64Url(segment);
  return JSON.parse(new TextDecoder().decode(bytes)) as T;
};

const signingKeys = async (forceRefresh = false) => {
  const now = Date.now();
  if (!forceRefresh && jwksCache && jwksCache.expiresAt > now)
    return jwksCache.keys;

  let response: Response;
  try {
    response = await fetch(GOOGLE_JWKS_URL, { redirect: "follow" });
  } catch {
    throw new HttpError(503, "Verifikasi Google sedang tidak tersedia.");
  }
  if (!response.ok)
    throw new HttpError(503, "Verifikasi Google sedang tidak tersedia.");

  const payload: unknown = await response.json();
  if (!payload || typeof payload !== "object" || !("keys" in payload)) {
    throw new HttpError(503, "Kunci verifikasi Google tidak valid.");
  }
  const keys = (payload as { keys?: unknown }).keys;
  if (!Array.isArray(keys))
    throw new HttpError(503, "Kunci verifikasi Google tidak valid.");

  const cacheControl = response.headers.get("cache-control") ?? "";
  const maxAge = Number(cacheControl.match(/max-age=(\d+)/i)?.[1] ?? 60);
  jwksCache = {
    keys: keys as GoogleJwk[],
    expiresAt: now + Math.min(Math.max(maxAge, 1), 21_600) * 1000,
  };
  return jwksCache.keys;
};

const getGoogleSigningKey = async (kid: string) => {
  let keys = await signingKeys();
  let jwk = keys.find((candidate) => candidate.kid === kid);
  if (!jwk) {
    keys = await signingKeys(true);
    jwk = keys.find((candidate) => candidate.kid === kid);
  }
  if (!jwk || jwk.kty !== "RSA" || (jwk.alg && jwk.alg !== "RS256")) {
    throw new HttpError(401, "Token Google tidak valid.");
  }

  try {
    return await crypto.subtle.importKey(
      "jwk",
      jwk,
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"],
    );
  } catch {
    throw new HttpError(401, "Token Google tidak valid.");
  }
};

export const verifyGoogleIdToken = async (idToken: unknown) => {
  if (
    typeof idToken !== "string" ||
    idToken.length < 20 ||
    idToken.length > 8192
  ) {
    throw new HttpError(401, "Token Google tidak valid.");
  }

  const parts = idToken.split(".");
  if (parts.length !== 3) throw new HttpError(401, "Token Google tidak valid.");

  let header: { alg?: unknown; kid?: unknown };
  let claims: GoogleClaims;
  try {
    header = decodeJsonSegment(parts[0]);
    claims = decodeJsonSegment(parts[1]);
  } catch {
    throw new HttpError(401, "Token Google tidak valid.");
  }

  if (header.alg !== "RS256" || typeof header.kid !== "string") {
    throw new HttpError(401, "Token Google tidak valid.");
  }

  const key = await getGoogleSigningKey(header.kid);
  let signatureValid = false;
  try {
    signatureValid = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      key,
      decodeBase64Url(parts[2]),
      new TextEncoder().encode(`${parts[0]}.${parts[1]}`),
    );
  } catch {
    signatureValid = false;
  }
  if (!signatureValid) throw new HttpError(401, "Token Google tidak valid.");

  const nowSeconds = Math.floor(Date.now() / 1000);
  if (
    (claims.iss !== "accounts.google.com" &&
      claims.iss !== "https://accounts.google.com") ||
    claims.aud !== GOOGLE_CLIENT_ID ||
    (claims.azp !== undefined && claims.azp !== GOOGLE_CLIENT_ID) ||
    typeof claims.exp !== "number" ||
    !Number.isFinite(claims.exp) ||
    claims.exp <= nowSeconds ||
    (claims.nbf !== undefined &&
      (typeof claims.nbf !== "number" ||
        !Number.isFinite(claims.nbf) ||
        claims.nbf > nowSeconds)) ||
    claims.email_verified !== true ||
    typeof claims.email !== "string" ||
    claims.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(claims.email)
  ) {
    throw new HttpError(401, "Token Google tidak valid atau kedaluwarsa.");
  }
  return claims.email.trim().toLowerCase();
};

export const validateText = (
  value: unknown,
  label: string,
  maxLength: number,
) => {
  if (typeof value !== "string")
    throw new HttpError(400, `${label} wajib diisi.`);
  const normalized = value.trim();
  if (!normalized || normalized.length > maxLength) {
    throw new HttpError(400, `${label} tidak valid.`);
  }
  return normalized;
};

export const validatePackage = (value: unknown) => {
  if (value !== 1 && value !== 2)
    throw new HttpError(400, "Paket harus 1 atau 2.");
  return value;
};

const randomToken = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
};

export const sha256Hex = async (value: string) => {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
};

const hashesMatch = (left: string, right: string) => {
  if (left.length !== right.length) return false;
  let difference = 0;
  for (let index = 0; index < left.length; index += 1) {
    difference |= left.charCodeAt(index) ^ right.charCodeAt(index);
  }
  return difference === 0;
};

export const createSessionToken = async () => {
  const token = randomToken();
  return { token, tokenHash: await sha256Hex(token) };
};

export const getSession = (db: D1Database, id: string) =>
  db.prepare("SELECT * FROM sesi WHERE id = ?").bind(id).first<Session>();

export const authorizeSession = async (
  db: D1Database,
  idValue: unknown,
  tokenValue: unknown,
) => {
  const id = validateText(idValue, "ID sesi", 64);
  if (typeof tokenValue !== "string" || tokenValue.length !== 64) {
    throw new HttpError(401, "Token sesi tidak valid.");
  }
  const session = await getSession(db, id);
  if (!session) throw new HttpError(401, "Sesi atau token tidak valid.");
  const tokenHash = await sha256Hex(tokenValue);
  if (!hashesMatch(session.token_hash, tokenHash)) {
    throw new HttpError(401, "Sesi atau token tidak valid.");
  }
  return session;
};

export const parseSessionAnswers = (json: string) => {
  let value: unknown;
  try {
    value = JSON.parse(json);
  } catch {
    throw new Error("Data jawaban sesi tidak valid.");
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error("Data jawaban sesi tidak valid.");
  }
  const answers: Record<string, number> = {};
  for (const [questionNumber, answer] of Object.entries(value)) {
    const number = Number(questionNumber);
    if (
      !Number.isInteger(number) ||
      number < 1 ||
      number > QUESTION_COUNT ||
      !Number.isInteger(answer) ||
      (answer as number) < 0 ||
      (answer as number) > 3
    ) {
      throw new Error("Data jawaban sesi tidak valid.");
    }
    answers[String(number)] = answer as number;
  }
  return answers;
};

const loadAnswerKey = async (db: D1Database, paket: number) => {
  const result = await db
    .prepare("SELECT nomor, jawaban FROM kunci WHERE paket = ? ORDER BY nomor")
    .bind(paket)
    .all<{ nomor: number; jawaban: number }>();
  const rows = result.results ?? [];
  if (
    rows.length !== QUESTION_COUNT ||
    rows.some(
      (row, index) =>
        row.nomor !== index + 1 ||
        !Number.isInteger(row.jawaban) ||
        row.jawaban < 0 ||
        row.jawaban > 3,
    )
  ) {
    throw new Error("Kunci jawaban paket tidak lengkap atau tidak valid.");
  }
  return rows;
};

const publicResult = (session: Session): PublicResult => {
  if (
    typeof session.skor !== "number" ||
    typeof session.benar !== "number" ||
    typeof session.salah !== "number" ||
    typeof session.kosong !== "number"
  ) {
    throw new Error("Hasil sesi belum tersedia.");
  }
  return {
    skor: session.skor,
    benar: session.benar,
    salah: session.salah,
    kosong: session.kosong,
  };
};

export const finishSession = async (
  db: D1Database,
  sessionId: string,
  reason: string,
  submittedAt = Date.now(),
) => {
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const session = await getSession(db, sessionId);
    if (!session) return null;
    if (session.submit !== null && session.benar !== null) return session;

    const answers = parseSessionAnswers(session.jawaban);
    const answerKey = await loadAnswerKey(db, session.paket);
    const correct = answerKey.reduce(
      (count, question) =>
        count + Number(answers[String(question.nomor)] === question.jawaban),
      0,
    );
    const answered = Object.keys(answers).length;
    const wrong = answered - correct;
    const blank = QUESTION_COUNT - answered;
    const score = Math.round((correct / QUESTION_COUNT) * 10000) / 100;

    const result = await db
      .prepare(
        `UPDATE sesi
         SET submit = COALESCE(submit, ?),
             alasan = COALESCE(alasan, ?),
             benar = ?,
             salah = ?,
             kosong = ?,
             skor = ?
         WHERE id = ? AND benar IS NULL AND jawaban = ?
         RETURNING *`,
      )
      .bind(
        submittedAt,
        reason,
        correct,
        wrong,
        blank,
        score,
        sessionId,
        session.jawaban,
      )
      .first<Session>();
    if (result) return result;
  }
  throw new HttpError(503, "Hasil ujian sedang diproses; silakan coba lagi.");
};

const activeResultDeliveries = new Map<string, Promise<boolean>>();

const safeFailureReason = (
  error: unknown,
  configuredUrl: string,
  secret: string,
) => {
  const reason =
    error instanceof Error ? `${error.name}: ${error.message}` : "Unknown error";
  return reason
    .replaceAll(configuredUrl, "[URL]")
    .replaceAll(secret, "[REDACTED]")
    .replace(/https?:\/\/[^\s"'<>]+/gi, "[URL]")
    .slice(0, 240);
};

const deliverResultToAppsScript = async (
  db: D1Database,
  env: TkaEnv,
  sessionId: string,
) => {
  const session = await getSession(db, sessionId);
  if (!session || session.submit === null || session.benar === null)
    return false;
  if (session.terkirim === 1) return true;
  if (!env.APPS_SCRIPT_URL || !env.APPS_SCRIPT_SECRET) {
    console.error(
      "[TKA] Apps Script belum dikonfigurasi untuk pengiriman hasil.",
    );
    return false;
  }

  let url: URL;
  try {
    url = new URL(env.APPS_SCRIPT_URL);
  } catch {
    console.error("[TKA] URL Apps Script tidak valid.");
    return false;
  }
  if (url.protocol !== "https:" || url.username || url.password) {
    console.error("[TKA] URL Apps Script harus HTTPS tanpa kredensial URL.");
    return false;
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method: "POST",
      redirect: "follow",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": session.id,
      },
      body: JSON.stringify({
        secret: env.APPS_SCRIPT_SECRET,
        submissionId: session.id,
        tryOut: `Try Out TKA Matematika Paket ${session.paket}`,
        nama: session.nama,
        sekolah: session.sekolah,
        kelas: session.kelas,
        email: session.email,
        mulai: new Date(session.mulai).toISOString(),
        submit: new Date(session.submit).toISOString(),
        benar: session.benar,
        salah: session.salah,
        kosong: session.kosong,
        skor: session.skor,
        pelanggaran: session.pelanggaran,
        alasan: session.alasan,
      }),
      signal: AbortSignal.timeout(25_000),
    });
  } catch (error) {
    console.error(
      "[TKA] Permintaan hasil ke Apps Script gagal:",
      safeFailureReason(error, env.APPS_SCRIPT_URL, env.APPS_SCRIPT_SECRET),
    );
    return false;
  }
  if (!response.ok) {
    console.error(`[TKA] Apps Script membalas HTTP ${response.status}.`);
    return false;
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    console.error("[TKA] Balasan Apps Script bukan JSON yang valid.");
    return false;
  }
  if (
    !payload ||
    typeof payload !== "object" ||
    !("ok" in payload) ||
    payload.ok !== true
  ) {
    console.error("[TKA] Apps Script tidak mengonfirmasi penerimaan hasil.");
    return false;
  }

  await db
    .prepare("UPDATE sesi SET terkirim = 1 WHERE id = ? AND submit IS NOT NULL")
    .bind(session.id)
    .run();
  return true;
};

export const sendResultToAppsScript = (
  db: D1Database,
  env: TkaEnv,
  sessionId: string,
) => {
  const activeDelivery = activeResultDeliveries.get(sessionId);
  if (activeDelivery) return activeDelivery;

  const delivery = deliverResultToAppsScript(db, env, sessionId);
  activeResultDeliveries.set(sessionId, delivery);
  void delivery.then(
    () => {
      if (activeResultDeliveries.get(sessionId) === delivery)
        activeResultDeliveries.delete(sessionId);
    },
    () => {
      if (activeResultDeliveries.get(sessionId) === delivery)
        activeResultDeliveries.delete(sessionId);
    },
  );
  return delivery;
};

export const scheduleMaintenance = (context: TkaContext) => {
  const task = processPendingSessions(context.env).catch((error: unknown) => {
    console.error("[TKA] Pemeliharaan sesi tertunda gagal.", error);
  });
  context.waitUntil(task);
};

export const processPendingSessions = async (env: TkaEnv) => {
  if (!env?.DB) return;
  const db = env.DB;
  const now = Date.now();
  const pending = await db
    .prepare(
      `SELECT id, submit, benar, alasan
       FROM sesi
       WHERE (submit IS NULL AND batas + ? <= ?)
          OR (submit IS NOT NULL AND (benar IS NULL OR terkirim = 0))
       ORDER BY COALESCE(submit, batas) ASC
       LIMIT ?`,
    )
    .bind(ANSWER_GRACE_MS, now, MAINTENANCE_BATCH_SIZE)
    .all<{
      id: string;
      submit: number | null;
      benar: number | null;
      alasan: string | null;
    }>();

  for (const item of pending.results ?? []) {
    if (item.submit === null) {
      await finishSession(db, item.id, "waktu_habis", now);
    } else if (item.benar === null) {
      await finishSession(
        db,
        item.id,
        item.alasan ?? "waktu_habis",
        item.submit,
      );
    }
    await sendResultToAppsScript(db, env, item.id);
  }
};

export const handleRouteError = (route: string, error: unknown) => {
  if (error instanceof HttpError)
    return jsonResponse({ error: error.message }, error.status);
  console.error(`[TKA] Endpoint ${route} gagal.`, error);
  return jsonResponse(
    { error: "Terjadi kesalahan saat memproses ujian." },
    500,
  );
};

export const validateQuestionNumber = (value: unknown) => {
  if (
    typeof value !== "number" ||
    !Number.isInteger(value) ||
    value < 1 ||
    value > 30
  ) {
    throw new HttpError(400, "Nomor soal harus 1 sampai 30.");
  }
  return value;
};

export const validateAnswer = (value: unknown) => {
  if (
    typeof value !== "number" ||
    !Number.isInteger(value) ||
    value < 0 ||
    value > 3
  ) {
    throw new HttpError(400, "Jawaban harus 0 sampai 3.");
  }
  return value;
};

export const validateViolationType = (value: unknown) => {
  if (
    typeof value !== "string" ||
    value.length > 64 ||
    !/^[a-zA-Z0-9_-]{1,64}$/.test(value)
  ) {
    throw new HttpError(400, "Jenis pelanggaran tidak valid.");
  }
  return value;
};

export const resultFromSession = (session: Session) => publicResult(session);

export const getCurrentTime = () => Date.now();

export const ANSWER_GRACE_PERIOD_MS = ANSWER_GRACE_MS;
export const SESSION_DURATION = SESSION_DURATION_MS;
export const VIOLATION_DEDUP_MS = VIOLATION_COOLDOWN_MS;
