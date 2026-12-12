import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";
import { tkaPrediksiMatematika2026Paket6 } from "@/data/tka/prediksiMatematika2026Paket6";
import { tkaPrediksiMatematika2026Paket6Pembahasan } from "@/data/tka/prediksiMatematika2026Paket6Pembahasan";

const TKAPrediksiMatematika2026Paket6Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={8}
    questions={tkaPrediksiMatematika2026Paket6}
    discussions={tkaPrediksiMatematika2026Paket6Pembahasan}
    imagePrefix="/tka-prediksi-paket-6"
  />
);

export default TKAPrediksiMatematika2026Paket6Page;
