import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";
import { tkaPrediksiMatematika2026Paket2 } from "@/data/tka/prediksiMatematika2026Paket2";
import { tkaPrediksiMatematika2026Paket2Pembahasan } from "@/data/tka/prediksiMatematika2026Paket2Pembahasan";

const TKAPrediksiMatematika2026Paket2Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={3}
    questions={tkaPrediksiMatematika2026Paket2}
    discussions={tkaPrediksiMatematika2026Paket2Pembahasan}
    imagePrefix="/tka-prediksi-paket-2"
  />
);

export default TKAPrediksiMatematika2026Paket2Page;
