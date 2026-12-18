import {
  utulUgmTkaSaintek2019Kode924Discussions,
  utulUgmTkaSaintek2019Kode924Questions,
} from "@/data/tka/utulUgmTkaSaintek2019Kode924";
import { TKAPrediksiMatematikaPage } from "@/pages/tka/TKAPrediksiMatematika2026Page";

const SmaUtulUgmTkaSaintek924Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={924}
    packageName="TES KEMAMPUAN SAINTEK 2019 (924)"
    examTitle="TES KEMAMPUAN SAINTEK"
    classLabel="SMA"
    subjectLabel="TKA SAINTEK"
    academicYear="2019"
    timeLabel="150 Menit"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/sma/persiapan-ujian-mandiri-ptn/utul-ugm"
    questions={utulUgmTkaSaintek2019Kode924Questions}
    discussions={utulUgmTkaSaintek2019Kode924Discussions}
    imagePrefix=""
  />
);

export default SmaUtulUgmTkaSaintek924Page;
