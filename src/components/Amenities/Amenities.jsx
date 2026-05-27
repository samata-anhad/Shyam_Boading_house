import "./Amenities.css";

import { useEffect, useRef } from "react";

import gsap from "gsap";

import {
  FaWifi,
  FaSnowflake,
  FaBed,
  FaShieldAlt,
  FaTint,
  FaUtensils,
  FaBolt,
  FaCouch
} from "react-icons/fa";

export default function Amenities(){

  const amenityRef = useRef(null);

  useEffect(()=>{

    const ctx = gsap.context(()=>{

      gsap.fromTo(

        ".amenity-card",

        {
          opacity:0,
          y:60
        },

        {
          opacity:1,
          y:0,
          duration:1,
          stagger:0.15,
          ease:"power3.out"
        }

      );

    },amenityRef);

    return ()=> ctx.revert();

  },[]);

  const amenities = [

    {
      icon:<FaWifi />,
      title:"High Speed WiFi",
      desc:"Fast and reliable internet connectivity for study and work."
    },

    {
      icon:<FaSnowflake />,
      title:"AC & Non AC Rooms",
      desc:"Comfortable room options suitable for every preference."
    },

    {
      icon:<FaBed />,
      title:"Fully Furnished",
      desc:"Modern beds, wardrobes, tables and daily essential furniture."
    },

    {
      icon:<FaShieldAlt />,
      title:"Safe Environment",
      desc:"Peaceful and secure atmosphere specially for girls."
    },

    {
      icon:<FaTint />,
      title:"RO Drinking Water",
      desc:"Clean and hygienic drinking water available all day."
    },

    {
      icon:<FaUtensils />,
      title:"Kitchen Facility",
      desc:"Attached kitchen space for comfortable daily living."
    },

    {
      icon:<FaBolt />,
      title:"Power Backup",
      desc:"24x7 electricity support with uninterrupted comfort."
    },

    {
      icon:<FaCouch />,
      title:"Housekeeping",
      desc:"Clean and properly maintained rooms and common areas."
    }

  ];

  return(

    <section
      className="amenities section"
      id="amenities"
      ref={amenityRef}
    >

      <div className="container">

        <div className="section-heading">

          <span className="section-subtitle">
            Premium Amenities
          </span>

          <h2>
            Designed For Comfortable Living
          </h2>

          <p className="amenities-subtext">

            Shyam Boarding House provides all modern facilities
            required for a peaceful and convenient stay in
            North Kolkata.

          </p>

        </div>

        <div className="amenities-grid">

          {
            amenities.map((item,index)=>(

              <div
                className="amenity-card"
                key={index}
              >

                <div className="amenity-glow"></div>

                <div className="amenity-icon">

                  {item.icon}

                </div>

                <h3>

                  {item.title}

                </h3>

                <p>

                  {item.desc}

                </p>

              </div>

            ))
          }

        </div>

      </div>

    </section>

  );

}