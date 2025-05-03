import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from "../assets/Logo_Kings.png"
import "./styles.css"

function NavBar(){
    return(
       <nav className="navbar">
            <NavLink to="/">
                <img className="navbar_logo" src={logo} alt="Kings Logo" />
            </NavLink>
            <div className="nav_links">
                <NavLink to="/"
                className="nav_link" activeClassName="active">Home</NavLink>
                <NavLink to="/Services"
                className="nav_link" activeClassName="active">Services</NavLink>
                <NavLink to="/Location" 
                className="nav_link" activeClassName="active">Location</NavLink>
                <NavLink to="/About" 
                className="nav_link" activeClassName="active">About Us</NavLink>
            </div>
            <NavLink className="nav_button" to="https://apagitu">
                Book Now!
            </NavLink>
            
            {/* <a href="/">
                <img className="navbar-logo" src={logo} alt="Kings Logo" />
            </a>   */}
            {/* <ul>
                <li>
                    <a href="/Home">Home</a>
                </li>

                <li>
                    <a href="/Services">Services</a>
                </li>
                <li>
                    <a href="/Location">Location</a>    
                </li>  
                <li>
                    <a href="/About_Us">About Us</a>
                </li>  
            </ul> */}
       </nav> 

    );
}

export default NavBar