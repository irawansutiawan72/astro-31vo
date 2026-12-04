import {
  authorizeSession,
  finishSession,
  getCurrentTime,
  handleRouteError,
  jsonResponse,
  methodNotAllowed,
  readJson,
  requireDatabase,
  resultFromSession,
  scheduleMaintenance,
  type TkaContext,
} from "./_shared.ts";

export const onRequestPost = async (context: TkaContext) => {
  scheduleMaintenance(context);
  try {
    const db = requireDatabase(context.env);
    const body = await readJson(context.request);
    const session = await authorizeSession(db, body.sesiId, body.token);
    const now = getCurrentTime();
    const expired = session.batas + 15_000 <= now;
    const completed = await finishSession(
      db,
      session.id,
      expired ? "waktu_habis" : "manual",
      now,
    );
    if (!completed) throw new Error("Sesi ujian tidak ditemukan saat submit.");
    scheduleMaintenance(context);
    return jsonResponse(resultFromSession(completed));
  } catch (error) {
    return handleRouteError("submit", error);
  }
};

export const onRequest = () => methodNotAllowed();
