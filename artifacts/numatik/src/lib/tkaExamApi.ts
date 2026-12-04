export type TkaPackage = 1 | 2;

export type TkaSessionCredentials = {
  sesiId: string;
  token: string;
  mulai: number;
  batas: number;
};

export type TkaExamResult = {
  skor: number;
  benar: number;
  salah: number;
  kosong: number;
};

export type TkaSessionStatus = {
  sisaMs: number;
  jawaban: Record<string, number>;
  pelanggaran: number;
  sudahSubmit: boolean;
  hasil: TkaExamResult | null;
};

export type TkaViolationResponse =
  | { pelanggaran: number; tercatat: boolean; diabaikan?: boolean }
  | TkaExamResult;

export class TkaExamApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "TkaExamApiError";
  }
}

const post = async <T>(endpoint: string, body: Record<string, unknown>) => {
  let response: Response;
  try {
    response = await fetch(`/api/tka/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new TkaExamApiError("Tidak dapat terhubung ke server ujian.", 0);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new TkaExamApiError(
      "Server ujian mengirim respons yang tidak valid.",
      response.status,
    );
  }

  if (!response.ok) {
    const message =
      data &&
      typeof data === "object" &&
      "error" in data &&
      typeof data.error === "string"
        ? data.error
        : "Permintaan ke server ujian gagal.";
    throw new TkaExamApiError(message, response.status);
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new TkaExamApiError(
      "Server ujian mengirim respons yang tidak valid.",
      response.status,
    );
  }
  return data as T;
};

export const startTkaExamSession = (input: {
  idToken: string;
  nama: string;
  sekolah: string;
  kelas: string;
  paket: TkaPackage;
}) =>
  post<
    TkaSessionCredentials & {
      jawaban: Record<string, number>;
      pelanggaran: number;
      dilanjutkan: boolean;
    }
  >("mulai", input);

export const saveTkaExamAnswer = (
  session: TkaSessionCredentials,
  questionNumber: number,
  answerIndex: number,
) =>
  post<{ tersimpan: true }>("jawab", {
    sesiId: session.sesiId,
    token: session.token,
    nomor: questionNumber,
    jawaban: answerIndex,
  });

export const reportTkaExamViolation = (
  session: TkaSessionCredentials,
  kind: string,
) =>
  post<TkaViolationResponse>("pelanggaran", {
    sesiId: session.sesiId,
    token: session.token,
    jenis: kind,
  });

export const submitTkaExamSession = (session: TkaSessionCredentials) =>
  post<TkaExamResult>("submit", {
    sesiId: session.sesiId,
    token: session.token,
  });

export const getTkaExamStatus = (session: TkaSessionCredentials) =>
  post<TkaSessionStatus>("status", {
    sesiId: session.sesiId,
    token: session.token,
  });
