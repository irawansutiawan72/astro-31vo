import { Navigate } from "react-router-dom";
import DirectTopicMenu from "@/components/DirectTopicMenu";
import { useJenjang, type JenjangAktif } from "@/hooks/useJenjang";

const TugasLatihanMandiriPage = ({ jenjangOverride }: { jenjangOverride?: JenjangAktif }) => {
  const [selectedJenjang] = useJenjang();
  const jenjang = jenjangOverride ?? selectedJenjang;

  if (!jenjangOverride && jenjang === "sd") {
    return <Navigate to="/sd/tugas-latihan-mandiri" replace />;
  }

  return <DirectTopicMenu kind="latihan" jenjangOverride={jenjang} />;
};

export default TugasLatihanMandiriPage;
