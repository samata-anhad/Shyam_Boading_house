import "./Footer.css";

import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaEnvelope,
  FaInstagram,
  FaFacebookF
} from "react-icons/fa";

export default function Footer(){

  return(

    <footer className="footer">

      <div className="container">

        <div className="footer-top">

          <div className="footer-about">

            <img
              src="/images/logo.jpg"
              alt="Shyam Boarding House"
              className="footer-logo"
            />

            <p>
              Shyam Boarding House is a safe and comfortable
              girls PG in Girish Park, North Kolkata for
              college students and working women looking
              for a peaceful stay.
            </p>

            <div className="footer-socials">

              <a href="#">
                <FaFacebookF />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="https://wa.me/917980090895">
                <FaWhatsapp />
              </a>

            </div>

          </div>

          <div className="footer-links">

            <h3>
              Quick Links
            </h3>

            <ul>

              <li>
                <a href="#about">
                  About Us
                </a>
              </li>

              <li>
                <a href="#amenities">
                  Amenities
                </a>
              </li>

              <li>
                <a href="#rooms">
                  Rooms
                </a>
              </li>

              <li>
                <a href="#location">
                  Location
                </a>
              </li>

              <li>
                <a href="#contact">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          <div className="footer-contact">

            <h3>
              Contact Info
            </h3>

            <div className="footer-contact-item">

              <FaPhoneAlt />

              <a href="tel:7980090895">
                +91 79800 90895
              </a>

            </div>

            <div className="footer-contact-item">

              <FaEnvelope />

              <p>
                shyamboardinghouse@gmail.com
              </p>

            </div>

            <div className="footer-contact-item">

              <FaMapMarkerAlt />

              <p>
                4/5 Singhi Bagan Lane,
                Kolkata 700007
              </p>

            </div>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © 2026 Shyam Boarding House. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>

  );

}