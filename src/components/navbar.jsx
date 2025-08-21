import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/Logo_Kings.png";
import "./styles.css";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: false });

  return (
    <nav className="navbar" ref={ref}>
      <NavLink to="/">
        <img className="navbar_logo" src={logo} alt="Kings Logo" />
      </NavLink>
      <div className="nav_links">
        <NavLink
          to="/"
          className="nav_link"
          activeClassName="active"
          onClick={toggleMenu}
        >
          Home
        </NavLink>
        <NavLink
          to="/Services"
          className="nav_link"
          activeClassName="active"
          onClick={toggleMenu}
        >
          Services
        </NavLink>
        <NavLink
          to="/Location"
          className="nav_link"
          activeClassName="active"
          onClick={toggleMenu}
        >
          Location
        </NavLink>
      </div>
      <NavLink className="nav_button" to="https://">
        Book Now!
      </NavLink>
      <div
        className={`hamburger ${isMenuOpen ? "open" : ""}`}
        onClick={toggleMenu}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>
      <motion.div
        className={`mobile_menu ${isMenuOpen ? "open" : ""}`}
        initial={{ opacity: 0, y: 50 }}
        animate={isMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -25 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <NavLink
          to="/"
          className="mobile_nav_link"
          activeClassName="mobile_active"
          onClick={toggleMenu}
        >
          Home
        </NavLink>
        <NavLink
          to="/Services"
          className="mobile_nav_link"
          activeClassName="mobile_active"
          onClick={toggleMenu}
        >
          Services
        </NavLink>
        <NavLink
          to="/Location"
          className="mobile_nav_link"
          activeClassName="mobile_active"
          onClick={toggleMenu}
        >
          Location
        </NavLink>
        <NavLink
          className="mobile_nav_button"
          to="https://"
          onClick={toggleMenu}
        >
          Book Now!
        </NavLink>
      </motion.div>
    </nav>
  );
}

export default NavBar;
