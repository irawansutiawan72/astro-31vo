import { simakUi2019Ipa314Discussions } from "@/data/tka/simakUi2019Ipa314Pembahasan";
import { simakUi2019Ipa314Questions } from "@/data/tka/simakUi2019Ipa314";
import { TKAPrediksiMatematikaPage } from "@/pages/tka/TKAPrediksiMatematika2026Page";

const SmaSimakUiTkaIpa2019Kode314Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={314}
    packageName="SIMAK UI 2019 — TES KEMAMPUAN IPA (314)"
    examTitle="TES KEMAMPUAN IPA"
    classLabel="SMA"
    subjectLabel="MATEMATIKA IPA • BIOLOGI • FISIKA • KIMIA"
    academicYear="2019"
    timeLabel="120 Menit"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/sma/persiapan-ujian-mandiri-ptn/simak-ui"
    questions={simakUi2019Ipa314Questions}
    discussions={simakUi2019Ipa314Discussions}
    imagePrefix="/simak-ui-2019-314"
  />
);

export default SmaSimakUiTkaIpa2019Kode314Page;
