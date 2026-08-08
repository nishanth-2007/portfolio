import { BrowserRouter,Route,Routes } from "react-router-dom";
import "./App.css";
import MainLayout from "./layouts/MainLayout";
import About from "./Pages/About/About";
import Resume from "./Pages/Resume/Resume";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
          <Route index element={<About />} />
          <Route path="resume" element={<Resume />} />
        </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
