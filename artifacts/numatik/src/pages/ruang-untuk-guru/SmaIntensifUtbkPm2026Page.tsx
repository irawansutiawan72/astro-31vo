import { intensifUtbkPm2026Discussions, intensifUtbkPm2026Questions } from "@/data/tka/intensifUtbkPm2026";
import { TKAPrediksiMatematikaPage } from "@/pages/tka/TKAPrediksiMatematika2026Page";

const SmaIntensifUtbkPm2026Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={2026}
    packageName="Penalaran Matematika Tahun 2026"
    classLabel="SMA"
    academicYear="2026"
    timeLabel="Tidak dicantumkan"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/ruang-untuk-guru/sma/intensif-utbk-snbt/penalaran-matematika"
    questions={intensifUtbkPm2026Questions}
    discussions={intensifUtbkPm2026Discussions}
    imagePrefix=""
  />
);

export default SmaIntensifUtbkPm2026Page;
