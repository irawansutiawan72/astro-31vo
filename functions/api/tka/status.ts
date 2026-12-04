import {
  authorizeSession,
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
  resultFromSession,
  scheduleMaintenance,
  type Session,
  type TkaContext,
} from "./_shared.ts";

export const onRequestPost = async (context: TkaContext) => {
  scheduleMaintenance(context);
  try {
    const db = requireDatabase(context.env);
    const body = await readJson(context.request);
    let session: Session = await authorizeSession(db, body.sesiId, body.token);
    const now = getCurrentTime();

    if (session.submit === null && session.batas + 15_000 <= now) {
      await finishSession(db, session.id, "waktu_habis", now);
      scheduleMaintenance(context);
      const completed = await getSession(db, session.id);
      if (!completed) throw new HttpError(401, "Sesi atau token tidak valid.");
      session = completed;
    }

    return jsonResponse({
      sisaMs: session.submit === null ? Math.max(0, session.batas - now) : 0,
      jawaban: parseSessionAnswers(session.jawaban),
      pelanggaran: session.pelanggaran,
      sudahSubmit: session.submit !== null,
      hasil: session.submit === null ? null : resultFromSession(session),
    });
  } catch (error) {
    return handleRouteError("status", error);
  }
};

export const onRequest = () => methodNotAllowed();
