import { umUgmTkdUmum2019Discussions, umUgmTkdUmum2019Questions } from "@/data/tka/umUgmTkdUmum2019";
import { TKAPrediksiMatematikaPage } from "@/pages/tka/TKAPrediksiMatematika2026Page";

const SmaUmUgmTkdUmum2019Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={2019}
    packageName="Tes Kemampuan Dasar Umum Tahun 2019"
    examTitle="TES KEMAMPUAN DASAR UMUM"
    classLabel="SMA"
    academicYear="2019"
    timeLabel="Tidak dicantumkan"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/ruang-untuk-guru/sma/persiapan-ujian-mandiri-ptn/um-ugm"
    questions={umUgmTkdUmum2019Questions}
    discussions={umUgmTkdUmum2019Discussions}
    imagePrefix=""
  />
);

export default SmaUmUgmTkdUmum2019Page;
