import Navbar from "../components/Navbar/Navbar";
import { Sidebar } from "../components/Sidebar/Sidebar";
import "./MainLayout.css";

function MainLayout() {
  return (
    <div className="layout">
      <Sidebar />

      <div className="main-content">
        <div className="page-card">
          
            <Navbar />
          
          <div className="page-content"
            //about resume...pages
          ></div>
        </div>
      </div>
    </div>
  );
}

export default MainLayout;
