import {
  utulUgmTkaSaintek2019Kode923Discussions,
  utulUgmTkaSaintek2019Kode923Questions,
} from "@/data/tka/utulUgmTkaSaintek2019Kode923";
import { TKAPrediksiMatematikaPage } from "@/pages/tka/TKAPrediksiMatematika2026Page";

const SmaUtulUgmTkaSaintek923Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={923}
    packageName="TES KEMAMPUAN SAINTEK 2019 923"
    examTitle="TES KEMAMPUAN SAINTEK"
    classLabel="SMA"
    subjectLabel="TKA SAINTEK"
    academicYear="2019"
    timeLabel="150 Menit"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/sma/persiapan-ujian-mandiri-ptn/utul-ugm"
    questions={utulUgmTkaSaintek2019Kode923Questions}
    discussions={utulUgmTkaSaintek2019Kode923Discussions}
    imagePrefix=""
  />
);

export default SmaUtulUgmTkaSaintek923Page;
