import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";
import { tkaPrediksiMatematika2026Paket4 } from "@/data/tka/prediksiMatematika2026Paket4";
import { tkaPrediksiMatematika2026Paket4Pembahasan } from "@/data/tka/prediksiMatematika2026Paket4Pembahasan";

const TKAPrediksiMatematika2026Paket4Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={4}
    questions={tkaPrediksiMatematika2026Paket4}
    discussions={tkaPrediksiMatematika2026Paket4Pembahasan}
    imagePrefix="/tka-prediksi-paket-4"
  />
);

export default TKAPrediksiMatematika2026Paket4Page;
