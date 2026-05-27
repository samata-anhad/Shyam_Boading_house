import "./Rooms.css";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Rooms(){

  const roomRef = useRef(null);

  useEffect(()=>{

    const ctx = gsap.context(()=>{

      gsap.fromTo(
        ".room-card",
        {
          opacity:0,
          y:50
        },
        {
          opacity:1,
          y:0,
          duration:1,
          stagger:0.2,
          ease:"power3.out"
        }
      );

    },roomRef);

    return ()=> ctx.revert();

  },[]);

  const rooms = [
    
    {
      image:"/images/room1.png",
      title:"Single Sharing Room",
      desc:"Private and peaceful accommodation for students and working women."
    },
    {
      image:"/images/room4.png",
      title:"Double Sharing Room",
      desc:"Comfortable shared rooms with modern facilities and furniture."
    },
    {
      image:"/images/room3.png",
      title:"Triple Sharing Room",
      desc:"Affordable girls PG accommodation in North Kolkata."
    }
  ];

  return(

    <section
      className="rooms section"
      id="rooms"
      ref={roomRef}
    >

      <div className="container">

        <div className="section-heading">

          <span className="section-subtitle">
            Room Options
          </span>

          <h2>
            Choose Your Comfortable Stay
          </h2>

        </div>

        <div className="rooms-grid">

          {
            rooms.map((room,index)=>(

              <div className="room-card" key={index}>

                <div className="room-image">

                  <img
                    src={room.image}
                    alt={room.title}
                  />

                </div>

                <div className="room-content">

                  <h3>
                    {room.title}
                  </h3>

                  <p>
                    {room.desc}
                  </p>

                </div>

              </div>

            ))
          }

        </div>

      </div>

    </section>

  );

}