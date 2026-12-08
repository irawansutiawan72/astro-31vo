import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";
import { tkaPrediksiMatematika2026Paket7 } from "@/data/tka/prediksiMatematika2026Paket7";
import { tkaPrediksiMatematika2026Paket7Pembahasan } from "@/data/tka/prediksiMatematika2026Paket7Pembahasan";

const TKAPrediksiMatematika2026Paket7Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={7}
    questions={tkaPrediksiMatematika2026Paket7}
    discussions={tkaPrediksiMatematika2026Paket7Pembahasan}
    imagePrefix="/tka-prediksi-paket-7"
  />
);

export default TKAPrediksiMatematika2026Paket7Page;
