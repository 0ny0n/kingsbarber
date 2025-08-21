import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import "./global.css";
import NavBar from "./components/navbar";
import Home from "./pages/Home";
import Services from "./pages/Services/Services";
import Location from "./pages/Location";
import AboutUs from "./pages/AboutUs";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on route change
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Location" element={<Location />} />
        {/* <Route path="/About" element={<AboutUs />} /> */}
      </Routes>
    </BrowserRouter>
  );
}
export default App;
