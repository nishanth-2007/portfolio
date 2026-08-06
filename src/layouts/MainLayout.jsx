import Navbar from "../components/Navbar/Navbar";
import { Sidebar } from "../components/Sidebar/Sidebar";

function MainLayout() {
    return (
        <>
            <div className="layout">
                <Sidebar />

                <div className="main-content">
                    <Navbar />

                </div>
            </div>
        </>
    );
}

export default MainLayout;