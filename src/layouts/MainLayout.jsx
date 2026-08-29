import Navbar from "../components/Navbar/Navbar";
import { Sidebar } from "../components/Sidebar/Sidebar";
import About from "../Pages/About/About";
import "./MainLayout.css";
import { Outlet, useLocation } from "react-router-dom";

function MainLayout() {
  const location = useLocation();

  return (
    <div className="layout">
      <Sidebar />

      <div className="main-content">
        <Navbar />

        <div className="page-transition" key={location.pathname}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default MainLayout;
