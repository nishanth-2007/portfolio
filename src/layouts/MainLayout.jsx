import Navbar from "../components/Navbar/Navbar";
import { Sidebar } from "../components/Sidebar/Sidebar";
import About from "../Pages/About/About";
import "./MainLayout.css";
import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
     <div className="layout">

            <Sidebar />

            <div className="main-content">

                <Navbar />

                <Outlet />

            </div>

        </div>
  );
}

export default MainLayout;
