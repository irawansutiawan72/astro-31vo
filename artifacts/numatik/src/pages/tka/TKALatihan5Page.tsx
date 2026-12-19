import { paket6VariasiQuestions } from "@/data/tka/paket6Variasi";
import { paket6VariasiPembahasan } from "@/data/tka/paket6VariasiPembahasan";
import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";

const TKALatihan5Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={10}
    packageName="Paket 10"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/tka"
    questions={paket6VariasiQuestions}
    discussions={paket6VariasiPembahasan}
    imagePrefix=""
  />
);

export default TKALatihan5Page;
