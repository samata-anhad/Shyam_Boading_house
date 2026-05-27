import "./Hero.css";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero(){

  const heroRef = useRef(null);

  useEffect(()=>{

    const ctx = gsap.context(()=>{

      gsap.from(".hero-content",{
        opacity:0,
        y:50,
        duration:1,
        ease:"power3.out"
      });

      gsap.from(".hero-image",{
        opacity:0,
        x:50,
        duration:1.2,
        ease:"power3.out"
      });

    },heroRef);

    return ()=> ctx.revert();

  },[]);

  return(

    <section
      className="hero section"
      ref={heroRef}
    >

      <div className="container hero-container">

        <div className="hero-content">

          <span className="hero-tag">
            Safe Girls PG in North Kolkata
          </span>

          <h1>
            Comfortable & Secure Girls PG Near Girish Park Metro
          </h1>

          <p>
            Shyam Boarding House offers peaceful accommodation
            for college students and working women with
            modern facilities and excellent metro connectivity.
          </p>

          <div className="hero-buttons">

            <a
              href="#contact"
              className="primary-btn"
            >
              Book Your Stay
            </a>

            <a
              href="tel:7980090895"
              className="secondary-btn"
            >
              Call Now
            </a>

          </div>

        </div>

        <div className="hero-image">

          <img
            src="/images/hero-building.png"
            alt="Girls PG in Girish Park"
          />

        </div>

      </div>

    </section>

  );

}