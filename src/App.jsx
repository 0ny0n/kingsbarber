import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./global.css";
import NavBar from "./components/navbar";
import Home from "./pages/Home";
import Services from "./pages/Services/Services";
import Location from "./pages/Location";
import AboutUs from "./pages/AboutUs";

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Services" element={<Services />} />
        <Route path="/Location" element={<Location />} />
        {/* <Route path="/About" element={<AboutUs />} /> */}
      </Routes>
    </Router>
  );
}
export default App;
