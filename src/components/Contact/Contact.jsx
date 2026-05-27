import "./Contact.css";

import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaEnvelope
} from "react-icons/fa";

export default function Contact(){

  return(

    <section className="contact section" id="contact">

      <div className="container">

        <div className="section-heading">

          <span className="section-subtitle">
            Contact Us
          </span>

          <h2>
            Book Your Stay At Shyam Boarding House
          </h2>

        </div>

        <div className="contact-wrapper">

          <div className="contact-info">

            <h3>
              Get In Touch
            </h3>

            <p>
              Looking for a safe and comfortable girls PG
              in North Kolkata? Contact us today for room
              availability and booking details.
            </p>

            <div className="info-card">

              <div className="info-icon">
                <FaPhoneAlt />
              </div>

              <div>

                <h4>Call Us</h4>

                <a href="tel:7980090895">
                  +91 79800 90895
                </a>

              </div>

            </div>

            <div className="info-card">

              <div className="info-icon">
                <FaWhatsapp />
              </div>

              <div>

                <h4>WhatsApp</h4>

                <a href="https://wa.me/917980090895">
                  Chat On WhatsApp
                </a>

              </div>

            </div>

            <div className="info-card">

              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>

              <div>

                <h4>Location</h4>

                <p>
                  Girish Park, North Kolkata
                </p>

              </div>

            </div>

            <div className="info-card">

              <div className="info-icon">
                <FaEnvelope />
              </div>

              <div>

                <h4>Email</h4>

                <p>
                  shyamboardinghouse@gmail.com
                </p>

              </div>

            </div>

          </div>

          <div className="contact-form-wrapper">

            <form className="contact-form">

              <div className="form-group">

                <input
                  type="text"
                  placeholder="Your Name"
                  required
                />

              </div>

              <div className="form-group">

                <input
                  type="tel"
                  placeholder="Phone Number"
                  required
                />

              </div>

              <div className="form-group">

                <input
                  type="email"
                  placeholder="Email Address"
                />

              </div>

              <div className="form-group">

                <select required>

                  <option value="">
                    Select Room Type
                  </option>

                  <option>
                    Single Sharing
                  </option>

                  <option>
                    Double Sharing
                  </option>

                  <option>
                    Triple Sharing
                  </option>

                </select>

              </div>

              <div className="form-group">

                <textarea
                  rows="5"
                  placeholder="Your Message"
                ></textarea>

              </div>

              <button
                type="submit"
                className="primary-btn submit-btn"
              >
                Send Enquiry
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>

  );

}