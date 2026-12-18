import { intensifUtbkPk2025BQuestions } from "@/data/tka/intensifUtbkPk2025B";
import { intensifUtbkPk2025BDiscussions } from "@/data/tka/intensifUtbkPk2025BPembahasan";
import { TKAPrediksiMatematikaPage } from "@/pages/tka/TKAPrediksiMatematika2026Page";

const SmaIntensifUtbkPk2025BPage = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={2025}
    packageName="Pengetahuan Kuantitatif Tahun 2025 B"
    examTitle="SNBT 2025"
    classLabel="SMA"
    subjectLabel="PENGETAHUAN KUANTITATIF"
    academicYear="2025"
    timeLabel="Paket B"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/ruang-untuk-guru/sma/intensif-utbk-snbt/pengetahuan-kuantitatif"
    questions={intensifUtbkPk2025BQuestions}
    discussions={intensifUtbkPk2025BDiscussions}
    imagePrefix=""
  />
);

export default SmaIntensifUtbkPk2025BPage;
