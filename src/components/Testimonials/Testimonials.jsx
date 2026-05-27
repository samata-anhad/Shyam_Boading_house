import "./Testimonials.css";

import {
  Swiper,
  SwiperSlide
} from "swiper/react";

import {
  Autoplay,
  Pagination
} from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import {
  FaStar,
  FaQuoteLeft
} from "react-icons/fa";

export default function Testimonials(){

  const reviews = [

    {
      name:"Ananya Sen",
      role:"College Student",
      review:"Very safe and peaceful environment for girls. The rooms are clean and metro connectivity is excellent.",
    },

    {
      name:"Priya Sharma",
      role:"Working Professional",
      review:"Comfortable stay with all facilities available. Perfect PG for working women in North Kolkata.",
    },

    {
      name:"Sneha Roy",
      role:"Student",
      review:"Affordable pricing with excellent amenities. The environment feels very homely and secure.",
    },

    {
      name:"Riya Das",
      role:"Resident",
      review:"Best girls PG near Girish Park Metro. Clean rooms, friendly atmosphere, and very convenient location.",
    },

    {
      name:"Madhurima Paul",
      role:"Working Professional",
      review:"WiFi, RO water, housekeeping and all daily facilities are properly maintained. Highly recommended.",
    },

    {
      name:"Poulomi Ghosh",
      role:"College Student",
      review:"The location is excellent for students and office goers. Safe environment and comfortable accommodation.",
    }

  ];

  return(

    <section className="testimonials section">

      <div className="container">

        <div className="section-heading">

          <span className="section-subtitle">
            Testimonials
          </span>

          <h2>
            What Our Residents Say
          </h2>

        </div>

        <Swiper

          modules={[Autoplay,Pagination]}

          spaceBetween={30}

          slidesPerView={3}

          loop={true}

          autoplay={{
            delay:3000,
            disableOnInteraction:false
          }}

          pagination={{
            clickable:true
          }}

          breakpoints={{

            0:{
              slidesPerView:1
            },

            768:{
              slidesPerView:2
            },

            1024:{
              slidesPerView:3
            }

          }}

          className="testimonial-slider"
        >

          {
            reviews.map((item,index)=>(

              <SwiperSlide key={index}>

                <div className="testimonial-card">

                  <div className="quote-icon">

                    <FaQuoteLeft />

                  </div>

                  <div className="testimonial-stars">

                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />

                  </div>

                  <p>
                    {item.review}
                  </p>

                  <div className="testimonial-user">

                    <div className="testimonial-avatar">

                      {item.name.charAt(0)}

                    </div>

                    <div>

                      <h3>
                        {item.name}
                      </h3>

                      <span>
                        {item.role}
                      </span>

                    </div>

                  </div>

                </div>

              </SwiperSlide>

            ))
          }

        </Swiper>

      </div>

    </section>

  );

}