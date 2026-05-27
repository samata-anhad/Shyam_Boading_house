import "./Location.css";

import {
  FaMapMarkerAlt,
  FaSubway,
  FaUniversity,
  FaShoppingBag,
  FaBriefcase
} from "react-icons/fa";

export default function Location(){

  const points = [

    {
      icon:<FaSubway />,
      title:"Near Metro Station",
      desc:"Just a few minutes from Girish Park and MG Road Metro."
    },

    {
      icon:<FaUniversity />,
      title:"Nearby Colleges",
      desc:"Easy connectivity to colleges and educational institutions."
    },

    {
      icon:<FaBriefcase />,
      title:"Office Connectivity",
      desc:"Convenient for working women travelling to office areas."
    },

    {
      icon:<FaShoppingBag />,
      title:"Markets & Essentials",
      desc:"Nearby markets, medical shops and daily convenience stores."
    }

  ];

  return(

    <section className="location section" id="location">

      <div className="container">

        <div className="section-heading">

          <span className="section-subtitle">
            Prime Location
          </span>

          <h2>
            Located At The Heart Of North Kolkata
          </h2>

          <p className="location-subtext">

            Shyam Boarding House offers excellent connectivity
            with metro access, nearby colleges, office areas,
            markets and essential services.

          </p>

        </div>

        <div className="location-wrapper">

          <div className="location-content">

            <div className="address-card">

              <div className="address-icon">

                <FaMapMarkerAlt />

              </div>

              <div>

                <span>
                  Address
                </span>

                <h3>
                  4/5 Singhi Bagan Lane,
                  Kolkata 700007,
                  West Bengal, India
                </h3>

              </div>

            </div>

            <div className="location-points">

              {
                points.map((item,index)=>(

                  <div
                    className="location-card"
                    key={index}
                  >

                    <div className="location-icon">

                      {item.icon}

                    </div>

                    <div>

                      <h3>
                        {item.title}
                      </h3>

                      <p>
                        {item.desc}
                      </p>

                    </div>

                  </div>

                ))
              }

            </div>

          </div>

          <div className="location-map">

            <iframe
              src="https://maps.google.com/maps?q=4/5%20Singhi%20Bagan%20Lane%20Kolkata&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border:"0" }}
              loading="lazy"
              title="Shyam Boarding House Location"
            ></iframe>

          </div>

        </div>

      </div>

    </section>

  );

}