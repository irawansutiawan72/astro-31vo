import { TKAPrediksiMatematikaPage } from "./TKAPrediksiMatematika2026Page";
import { tkaPrediksiMatematika2026Paket5 } from "@/data/tka/prediksiMatematika2026Paket5";
import { tkaPrediksiMatematika2026Paket5Pembahasan } from "@/data/tka/prediksiMatematika2026Paket5Pembahasan";

const TKAPrediksiMatematika2026Paket5Page = () => (
  <TKAPrediksiMatematikaPage
    packageNumber={10}
    questions={tkaPrediksiMatematika2026Paket5}
    discussions={tkaPrediksiMatematika2026Paket5Pembahasan}
    imagePrefix="/tka-prediksi-paket-5"
  />
);

export default TKAPrediksiMatematika2026Paket5Page;
