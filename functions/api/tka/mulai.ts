import {
  createSessionToken,
  finishSession,
  getCurrentTime,
  getSession,
  handleRouteError,
  HttpError,
  jsonResponse,
  methodNotAllowed,
  parseSessionAnswers,
  readJson,
  requireDatabase,
  scheduleMaintenance,
  SESSION_DURATION,
  verifyGoogleIdToken,
  validatePackage,
  validateText,
  type Session,
  type TkaContext,
} from "./_shared.ts";

const sessionResponse = (
  session: Session,
  token: string,
  dilanjutkan = false,
) => ({
  sesiId: session.id,
  token,
  mulai: session.mulai,
  batas: session.batas,
  jawaban: parseSessionAnswers(session.jawaban),
  pelanggaran: session.pelanggaran,
  dilanjutkan,
});

export const onRequestPost = async (context: TkaContext) => {
  scheduleMaintenance(context);
  try {
    const db = requireDatabase(context.env);
    const body = await readJson(context.request);
    const email = await verifyGoogleIdToken(body.idToken);
    const nama = validateText(body.nama, "Nama", 120);
    const sekolah = validateText(body.sekolah, "Sekolah", 160);
    const kelas = validateText(body.kelas, "Kelas", 40);
    const paket = validatePackage(body.paket);

    const existing = await db
      .prepare("SELECT * FROM sesi WHERE email = ? AND paket = ?")
      .bind(email, paket)
      .first<Session>();

    if (existing) {
      if (existing.submit !== null) {
        throw new HttpError(409, "Try Out ini sudah dikumpulkan.");
      }
      const now = getCurrentTime();
      if (existing.batas + 15_000 <= now) {
        await finishSession(db, existing.id, "waktu_habis", now);
        throw new HttpError(409, "Waktu Try Out telah habis.");
      }

      const { token, tokenHash } = await createSessionToken();
      const resumed = await db
        .prepare(
          `UPDATE sesi SET token_hash = ?
           WHERE id = ? AND token_hash = ? AND submit IS NULL AND batas + 15000 > ?
           RETURNING *`,
        )
        .bind(tokenHash, existing.id, existing.token_hash, now)
        .first<Session>();
      if (!resumed)
        throw new HttpError(
          409,
          "Sesi sedang diperbarui; silakan mulai kembali.",
        );
      return jsonResponse(sessionResponse(resumed, token, true));
    }

    const now = getCurrentTime();
    const id = crypto.randomUUID();
    const { token, tokenHash } = await createSessionToken();
    try {
      await db
        .prepare(
          `INSERT INTO sesi
           (id, email, nama, sekolah, kelas, paket, token_hash, mulai, batas, jawaban)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, '{}')`,
        )
        .bind(
          id,
          email,
          nama,
          sekolah,
          kelas,
          paket,
          tokenHash,
          now,
          now + SESSION_DURATION,
        )
        .run();
    } catch (error) {
      const raced = await db
        .prepare("SELECT id FROM sesi WHERE email = ? AND paket = ?")
        .bind(email, paket)
        .first<{ id: string }>();
      if (raced)
        throw new HttpError(
          409,
          "Sesi baru saja dibuat; silakan mulai kembali.",
        );
      throw error;
    }

    const created = await getSession(db, id);
    if (!created) throw new Error("Sesi baru tidak ditemukan setelah dibuat.");
    return jsonResponse(sessionResponse(created, token), 201);
  } catch (error) {
    return handleRouteError("mulai", error);
  }
};

export const onRequest = () => methodNotAllowed();
