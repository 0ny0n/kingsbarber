import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/Logo_Kings.png";
import "./styles.css";

function NavBar() {
  return (
    <nav className="navbar">
      <NavLink to="/">
        <img className="navbar_logo" src={logo} alt="Kings Logo" />
      </NavLink>
      <div className="nav_links">
        <NavLink to="/" className="nav_link" activeClassName="active">
          Home
        </NavLink>
        <NavLink to="/Services" className="nav_link" activeClassName="active">
          Services
        </NavLink>
        <NavLink to="/Location" className="nav_link" activeClassName="active">
          Location
        </NavLink>
        {/* <NavLink to="/About" className="nav_link" activeClassName="active">
          About Us
        </NavLink> */}
      </div>
      <NavLink className="nav_button" to="https://">
        Book Now!
      </NavLink>
    </nav>
  );
}

export default NavBar;
