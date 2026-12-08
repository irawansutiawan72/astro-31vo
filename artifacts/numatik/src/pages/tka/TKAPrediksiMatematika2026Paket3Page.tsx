import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";
import { tkaPrediksiMatematika2026Paket3 } from "@/data/tka/prediksiMatematika2026Paket3";
import { tkaPrediksiMatematika2026Paket3Pembahasan } from "@/data/tka/prediksiMatematika2026Paket3Pembahasan";

const TKAPrediksiMatematika2026Paket3Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={3}
    questions={tkaPrediksiMatematika2026Paket3}
    discussions={tkaPrediksiMatematika2026Paket3Pembahasan}
    imagePrefix="/tka-prediksi-paket-3"
  />
);

export default TKAPrediksiMatematika2026Paket3Page;
