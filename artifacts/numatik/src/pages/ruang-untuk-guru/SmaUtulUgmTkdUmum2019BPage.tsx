import {
  utulUgmTkdUmum2019BDiscussions,
} from "@/data/tka/utulUgmTkdUmum2019BPembahasan";
import { utulUgmTkdUmum2019BQuestions } from "@/data/tka/utulUgmTkdUmum2019B";
import { TKAPrediksiMatematikaPage } from "@/pages/tka/TKAPrediksiMatematika2026Page";

const SmaUtulUgmTkdUmum2019BPage = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={934}
    packageName="TES KEMAMPUAN DASAR UMUM TAHUN 2019 (934)"
    examTitle="TES KEMAMPUAN DASAR UMUM"
    classLabel="SMA"
    subjectLabel="TKDU"
    academicYear="2019"
    timeLabel="120 Menit"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/sma/persiapan-ujian-mandiri-ptn/utul-ugm"
    questions={utulUgmTkdUmum2019BQuestions}
    discussions={utulUgmTkdUmum2019BDiscussions}
    imagePrefix=""
  />
);

export default SmaUtulUgmTkdUmum2019BPage;
