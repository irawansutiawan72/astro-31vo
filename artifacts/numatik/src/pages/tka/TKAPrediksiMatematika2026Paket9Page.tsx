import { paket11YogyakartaQuestions } from "@/data/tka/paket11Yogyakarta";
import { paket11YogyakartaPembahasan } from "@/data/tka/paket11YogyakartaPembahasan";
import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";

const TKAPrediksiMatematika2026Paket9Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={9}
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/smp/tka"
    questions={paket11YogyakartaQuestions}
    discussions={paket11YogyakartaPembahasan}
  />
);

export default TKAPrediksiMatematika2026Paket9Page;
