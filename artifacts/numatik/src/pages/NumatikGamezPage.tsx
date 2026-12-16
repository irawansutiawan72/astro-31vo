import DirectTopicMenu from "@/components/DirectTopicMenu";
import { Navigate } from "react-router-dom";
import { useJenjang } from "@/hooks/useJenjang";

const NumatikGamezPage = () => {
  const [jenjang] = useJenjang();
  return jenjang === "sma"
    ? <Navigate to="/numatik-gamez/sma" replace />
    : <DirectTopicMenu kind="game" />;
};

export default NumatikGamezPage;
