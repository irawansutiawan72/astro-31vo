import { Outlet, useLocation } from "react-router-dom";

const GuruLayout = () => {
  const { pathname } = useLocation();
  const isSmaRoute =
    pathname === "/ruang-untuk-guru/sma" || pathname.startsWith("/ruang-untuk-guru/sma/");

  return (
    <div className={isSmaRoute ? "animation-submaterial-route sma-learning-design" : undefined}>
      <Outlet />
    </div>
  );
};

export default GuruLayout;
