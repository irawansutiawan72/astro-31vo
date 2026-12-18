import {
  utulUgmTkdUmum2019Kode634Discussions,
  utulUgmTkdUmum2019Kode634Questions,
} from "@/data/tka/utulUgmTkdUmum2019Kode634";
import { TKAPrediksiMatematikaPage } from "@/pages/tka/TKAPrediksiMatematika2026Page";

const SmaUtulUgmTkdUmum2019Kode634Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={634}
    packageName="TES KEMAMPUAN DASAR UMUM 2019 (634)"
    examTitle="TES KEMAMPUAN DASAR UMUM"
    classLabel="SMA"
    subjectLabel="TKDU"
    academicYear="2019"
    timeLabel="120 Menit"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/sma/persiapan-ujian-mandiri-ptn/utul-ugm"
    questions={utulUgmTkdUmum2019Kode634Questions}
    discussions={utulUgmTkdUmum2019Kode634Discussions}
    imagePrefix=""
  />
);

export default SmaUtulUgmTkdUmum2019Kode634Page;
