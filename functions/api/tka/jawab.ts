import {
  authorizeSession,
  finishSession,
  getCurrentTime,
  handleRouteError,
  HttpError,
  jsonResponse,
  methodNotAllowed,
  readJson,
  requireDatabase,
  validateAnswer,
  validateQuestionNumber,
  type TkaContext,
} from "./_shared.ts";

export const onRequestPost = async (context: TkaContext) => {
  try {
    const db = requireDatabase(context.env);
    const body = await readJson(context.request);
    const sessionId = body.sesiId;
    const token = body.token;
    const questionNumber = validateQuestionNumber(body.nomor);
    const answer = validateAnswer(body.jawaban);
    const session = await authorizeSession(db, sessionId, token);
    const now = getCurrentTime();

    if (session.submit !== null)
      throw new HttpError(409, "Sesi sudah dikumpulkan.");
    if (session.batas + 15_000 <= now) {
      await finishSession(db, session.id, "waktu_habis", now);
      return jsonResponse({ error: "Waktu Try Out telah habis." }, 409);
    }

    const updated = await db
      .prepare(
        `UPDATE sesi
         SET jawaban = json_set(jawaban, ?, ?)
         WHERE id = ? AND token_hash = ? AND submit IS NULL AND batas + 15000 > ?
         RETURNING id`,
      )
      .bind(
        `$."${questionNumber}"`,
        answer,
        session.id,
        session.token_hash,
        now,
      )
      .first<{ id: string }>();

    if (!updated)
      throw new HttpError(409, "Jawaban tidak tersimpan; periksa status sesi.");
    return jsonResponse({ tersimpan: true });
  } catch (error) {
    return handleRouteError("jawab", error);
  }
};

export const onRequest = () => methodNotAllowed();
