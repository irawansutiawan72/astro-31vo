import { paket11YogyakartaQuestions } from "@/data/tka/paket11Yogyakarta";
import { paket11YogyakartaPembahasan } from "@/data/tka/paket11YogyakartaPembahasan";
import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";

const TKALatihan8Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={11}
    packageName="Paket 11"
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/tka"
    questions={paket11YogyakartaQuestions}
    discussions={paket11YogyakartaPembahasan}
  />
);

export default TKALatihan8Page;
