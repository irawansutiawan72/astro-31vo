import { intensifUtbkPk2026Discussions, intensifUtbkPk2026Questions } from "@/data/tka/intensifUtbkPk2026";
import { TKAPrediksiMatematikaPage } from "@/pages/tka/TKAPrediksiMatematika2026Page";

const SmaIntensifUtbkPk2026Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={2026}
    packageName="Pengetahuan Kuantitatif Tahun 2026"
    classLabel="SMA"
    academicYear="2026"
    timeLabel="Tidak dicantumkan"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/ruang-untuk-guru/sma/intensif-utbk-snbt/pengetahuan-kuantitatif"
    questions={intensifUtbkPk2026Questions}
    discussions={intensifUtbkPk2026Discussions}
    imagePrefix=""
  />
);

export default SmaIntensifUtbkPk2026Page;
