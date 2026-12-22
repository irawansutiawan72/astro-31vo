import DirectTopicMenu from "@/components/DirectTopicMenu";
import { Navigate } from "react-router-dom";
import { useJenjang } from "@/hooks/useJenjang";

const NumatikGamezPage = ({
  jenjangOverride,
}: {
  jenjangOverride?: "sd" | "smp" | "sma";
} = {}) => {
  const [storedJenjang] = useJenjang();
  const jenjang = jenjangOverride ?? storedJenjang;
  return jenjang === "sma"
    ? <Navigate to="/sma/numatik-gamez" replace />
    : <DirectTopicMenu kind="game" jenjangOverride={jenjang} />;
};

export default NumatikGamezPage;
