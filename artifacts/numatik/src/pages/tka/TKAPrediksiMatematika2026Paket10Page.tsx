import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";
import { tkaPrediksiMatematika2026Paket10 } from "@/data/tka/prediksiMatematika2026Paket10";
import { tkaPrediksiMatematika2026Paket10Pembahasan } from "@/data/tka/prediksiMatematika2026Paket10Pembahasan";

const TKAPrediksiMatematika2026Paket10Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={10}
    questions={tkaPrediksiMatematika2026Paket10}
    discussions={tkaPrediksiMatematika2026Paket10Pembahasan}
    imagePrefix="/tka-prediksi-paket-10"
  />
);

export default TKAPrediksiMatematika2026Paket10Page;
