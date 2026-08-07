import Navbar from "../components/Navbar/Navbar";
import { Sidebar } from "../components/Sidebar/Sidebar";
import About from "../Pages/About/About";
import "./MainLayout.css";

function MainLayout() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="main-content">
        <div className="page-card">
          <div className="page-navbar">
            <Navbar />
          </div>

          <div className="page-content">
            <About />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MainLayout;
