import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";
import { tkaPrediksiMatematika2026Paket9 } from "@/data/tka/prediksiMatematika2026Paket9";
import { tkaPrediksiMatematika2026Paket9Pembahasan } from "@/data/tka/prediksiMatematika2026Paket9Pembahasan";

const TKAPrediksiMatematika2026Paket9Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={8}
    questions={tkaPrediksiMatematika2026Paket9}
    discussions={tkaPrediksiMatematika2026Paket9Pembahasan}
    imagePrefix="/tka-prediksi-paket-9"
  />
);

export default TKAPrediksiMatematika2026Paket9Page;
