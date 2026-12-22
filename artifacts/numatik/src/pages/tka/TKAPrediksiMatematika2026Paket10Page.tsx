import { paket12Questions } from "@/data/tka/paket12Matematika";
import { paket12Pembahasan } from "@/data/tka/paket12Pembahasan";
import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";

const TKAPrediksiMatematika2026Paket10Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={10}
    discussionSectionTitle="Tips dan Trik"
    stepsSectionTitle="Step by Step Penyelesaian"
    backPath="/smp/tka"
    questions={paket12Questions}
    discussions={paket12Pembahasan}
  />
);

export default TKAPrediksiMatematika2026Paket10Page;
