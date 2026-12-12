import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";
import { tkaPrediksiMatematika2026Paket8 } from "@/data/tka/prediksiMatematika2026Paket8";
import { tkaPrediksiMatematika2026Paket8Pembahasan } from "@/data/tka/prediksiMatematika2026Paket8Pembahasan";

const TKAPrediksiMatematika2026Paket8Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={7}
    questions={tkaPrediksiMatematika2026Paket8}
    discussions={tkaPrediksiMatematika2026Paket8Pembahasan}
    imagePrefix="/tka-prediksi-paket-8"
  />
);

export default TKAPrediksiMatematika2026Paket8Page;
