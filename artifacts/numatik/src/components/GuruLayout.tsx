import { Outlet, useLocation } from "react-router-dom";

const GuruLayout = () => {
  const { pathname } = useLocation();
  const isSmaRoute =
    pathname === "/sma" ||
    pathname.startsWith("/sma/");

  return (
    <div className={isSmaRoute ? "animation-submaterial-route sma-learning-design" : undefined}>
      <Outlet />
    </div>
  );
};

export default GuruLayout;
