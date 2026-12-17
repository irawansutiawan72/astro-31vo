import { Navigate } from "react-router-dom";
import DirectTopicMenu from "@/components/DirectTopicMenu";
import { useJenjang, type JenjangAktif } from "@/hooks/useJenjang";

const LKPDMenuPage = ({ jenjangOverride }: { jenjangOverride?: JenjangAktif }) => {
  const [selectedJenjang] = useJenjang();
  const jenjang = jenjangOverride ?? selectedJenjang;

  if (!jenjangOverride && jenjang === "sd") {
    return <Navigate to="/lkpd/sd" replace />;
  }

  return <DirectTopicMenu kind="lkpd" jenjangOverride={jenjang} />;
};

export default LKPDMenuPage;
