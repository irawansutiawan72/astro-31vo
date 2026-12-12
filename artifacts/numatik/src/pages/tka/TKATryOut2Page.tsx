import ExamBrowserTryOutBasePage, {
  type TryOutContext,
} from "../exam-browser/ExamBrowserTryOutBasePage";
import { tryOut2Questions } from "@/data/tka/tryOut2Questions";
import { tryOut2Explanations } from "@/data/tka/tryOut2Explanations";

const contexts: TryOutContext[] = [
  {
    title: "Alur Pembuatan Paspor",
    range: "7–7",
    body: "Verifikasi berkas berlangsung 15 menit, wawancara dan foto 20 menit, serta pembayaran di bank (mobile) 10 menit.",
  },
  {
    title: "Manajemen Efisiensi Pembangunan Gedung Serbaguna",
    range: "9–11",
    body: "Proyek pembangunan harus selesai dalam 40 hari dan dapat ditangani oleh 18 pekerja dengan produktivitas seragam. Total beban kerja adalah 720 orang-hari. Jika terjadi kendala, sisa beban kerja dibagi dengan sisa waktu efektif untuk menentukan kebutuhan pekerja.",
  },
];

const TKATryOut2Page = () => (
  <ExamBrowserTryOutBasePage
    packageNumber={2}
    questions={tryOut2Questions.map((question) => ({
      ...question,
      discussion: tryOut2Explanations[question.number],
    }))}
    contexts={contexts}
  />
);

export default TKATryOut2Page;
