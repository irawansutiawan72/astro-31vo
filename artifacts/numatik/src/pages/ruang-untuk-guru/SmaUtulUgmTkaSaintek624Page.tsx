import {
  utulUgmTkaSaintek2019Kode624Discussions,
  utulUgmTkaSaintek2019Kode624Questions,
} from "@/data/tka/utulUgmTkaSaintek2019Kode624";
import { TKAPrediksiMatematikaPage } from "@/pages/tka/TKAPrediksiMatematika2026Page";

const SmaUtulUgmTkaSaintek624Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={624}
    packageName="TES KEMAMPUAN SAINTEK 2019 624"
    examTitle="TES KEMAMPUAN SAINTEK"
    classLabel="SMA"
    subjectLabel="TKA SAINTEK"
    academicYear="2019"
    timeLabel="150 Menit"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/sma/persiapan-ujian-mandiri-ptn/utul-ugm"
    questions={utulUgmTkaSaintek2019Kode624Questions}
    discussions={utulUgmTkaSaintek2019Kode624Discussions}
    imagePrefix=""
  />
);

export default SmaUtulUgmTkaSaintek624Page;
