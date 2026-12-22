import DirectTopicMenu from "@/components/DirectTopicMenu";
import type { JenjangAktif } from "@/hooks/useJenjang";

const BukuAnimasiMatematikaPage = ({
  jenjangOverride,
}: {
  jenjangOverride?: JenjangAktif;
}) => <DirectTopicMenu kind="materi" jenjangOverride={jenjangOverride} />;

export default BukuAnimasiMatematikaPage;
