import { intensifUtbkPk2025Questions } from "@/data/tka/intensifUtbkPk2025";
import { intensifUtbkPk2025Discussions } from "@/data/tka/intensifUtbkPk2025Pembahasan";
import { TKAPrediksiMatematikaPage } from "@/pages/tka/TKAPrediksiMatematika2026Page";

const SmaIntensifUtbkPk2025Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={2025}
    packageName="Pengetahuan Kuantitatif Tahun 2025"
    examTitle="SNBT 2025"
    classLabel="SMA"
    subjectLabel="PENGETAHUAN KUANTITATIF"
    academicYear="2025"
    timeLabel="28 Mei 2025 — Sesi 2"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/ruang-untuk-guru/sma/intensif-utbk-snbt/pengetahuan-kuantitatif"
    questions={intensifUtbkPk2025Questions}
    discussions={intensifUtbkPk2025Discussions}
    imagePrefix=""
  />
);

export default SmaIntensifUtbkPk2025Page;
