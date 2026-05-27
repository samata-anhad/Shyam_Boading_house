import "./Navbar.css";

import { useState } from "react";

import {
  FaBars,
  FaTimes,
  FaPhoneAlt
} from "react-icons/fa";

export default function Navbar(){

  const [menuOpen,setMenuOpen] = useState(false);

  return(

    <header className="navbar">

      <div className="container navbar-container">

        <div className="logo-wrapper">

          <img
            src="/images/logo.jpg"
            alt="Shyam Boarding House"
            className="logo"
          />

        </div>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>

          <a href="#about">About</a>

          <a href="#amenities">Amenities</a>

          <a href="#rooms">Rooms</a>

          <a href="#location">Location</a>

          <a href="#contact">Contact</a>

        </nav>

        <div className="navbar-actions">

          <a
            href="tel:7980090895"
            className="call-btn"
          >

            <FaPhoneAlt />

            <span>
              79800 90895
            </span>

          </a>

          <div
            className="menu-toggle"
            onClick={()=>setMenuOpen(!menuOpen)}
          >

            {
              menuOpen
              ?
              <FaTimes />
              :
              <FaBars />
            }

          </div>

        </div>

      </div>

    </header>

  );

}