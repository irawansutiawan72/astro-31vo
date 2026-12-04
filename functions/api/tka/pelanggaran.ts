import {
  authorizeSession,
  finishSession,
  getCurrentTime,
  getSession,
  handleRouteError,
  HttpError,
  jsonResponse,
  methodNotAllowed,
  readJson,
  requireDatabase,
  resultFromSession,
  scheduleMaintenance,
  validateViolationType,
  type Session,
  type TkaContext,
} from "./_shared.ts";

export const onRequestPost = async (context: TkaContext) => {
  try {
    const db = requireDatabase(context.env);
    const body = await readJson(context.request);
    const session = await authorizeSession(db, body.sesiId, body.token);
    const kind = validateViolationType(body.jenis);
    const now = getCurrentTime();

    if (session.submit !== null)
      throw new HttpError(409, "Sesi sudah dikumpulkan.");
    if (session.batas + 15_000 <= now) {
      await finishSession(db, session.id, "waktu_habis", now);
      scheduleMaintenance(context);
      throw new HttpError(409, "Waktu Try Out telah habis.");
    }

    const batch = await db.batch([
      db
        .prepare(
          `INSERT INTO log_pelanggaran (sesi_id, jenis, waktu)
           SELECT ?, ?, ?
           WHERE EXISTS (
             SELECT 1 FROM sesi
             WHERE id = ? AND token_hash = ? AND submit IS NULL
               AND batas + 15000 > ?
           )
           AND NOT EXISTS (
             SELECT 1 FROM log_pelanggaran
             WHERE sesi_id = ? AND waktu > ?
           )
           AND (
             ? != 'lanjut_sesi'
             OR NOT EXISTS (
               SELECT 1 FROM log_pelanggaran
               WHERE sesi_id = ? AND waktu > ?
             )
           )
           RETURNING id`,
        )
        .bind(
          session.id,
          kind,
          now,
          session.id,
          session.token_hash,
          now,
          session.id,
          now - 3_000,
          kind,
          session.id,
          now - 30_000,
        ),
      db
        .prepare(
          `UPDATE sesi
           SET pelanggaran = (
                 SELECT COUNT(*) FROM log_pelanggaran WHERE sesi_id = ?
               ),
               submit = CASE
                 WHEN (SELECT COUNT(*) FROM log_pelanggaran WHERE sesi_id = ?) >= 3
                 THEN ?
                 ELSE submit
               END,
               alasan = CASE
                 WHEN (SELECT COUNT(*) FROM log_pelanggaran WHERE sesi_id = ?) >= 3
                 THEN 'pelanggaran'
                 ELSE alasan
               END
           WHERE id = ? AND token_hash = ? AND submit IS NULL AND batas + 15000 > ?
           RETURNING id`,
        )
        .bind(
          session.id,
          session.id,
          now,
          session.id,
          session.id,
          session.token_hash,
          now,
        ),
    ]);

    const updated = await getSession(db, session.id);
    if (!updated) throw new HttpError(401, "Sesi atau token tidak valid.");
    if (updated.submit !== null && updated.benar === null) {
      await finishSession(
        db,
        updated.id,
        updated.alasan ?? "pelanggaran",
        updated.submit,
      );
    }
    const current = (await getSession(db, session.id)) as Session | null;
    if (!current) throw new HttpError(401, "Sesi atau token tidak valid.");

    if (current.submit !== null) {
      scheduleMaintenance(context);
      return jsonResponse(resultFromSession(current));
    }

    const wasRecorded = (batch[0]?.meta.changes ?? 0) > 0;
    if (!wasRecorded && kind === "lanjut_sesi") {
      const recentViolation = await db
        .prepare(
          "SELECT 1 AS found FROM log_pelanggaran WHERE sesi_id = ? AND waktu > ? LIMIT 1",
        )
        .bind(session.id, now - 30_000)
        .first<{ found: number }>();
      if (recentViolation) {
        return jsonResponse({
          pelanggaran: current.pelanggaran,
          tercatat: false,
          diabaikan: true,
        });
      }
    }
    return jsonResponse({
      pelanggaran: current.pelanggaran,
      tercatat: wasRecorded,
    });
  } catch (error) {
    return handleRouteError("pelanggaran", error);
  }
};

export const onRequest = () => methodNotAllowed();
