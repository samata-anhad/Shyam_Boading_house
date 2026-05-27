import "./FAQ.css";

import { useState } from "react";

import {
  FaPlus,
  FaMinus
} from "react-icons/fa";

export default function FAQ(){

  const [activeIndex,setActiveIndex] = useState(null);

  const faqs = [

    {
      question:"Is Shyam Boarding House safe for girls?",
      answer:"Yes, Shyam Boarding House provides a safe and peaceful environment for college students and working women."
    },

    {
      question:"Are AC rooms available?",
      answer:"Yes, both AC and Non AC room options are available."
    },

    {
      question:"Is metro station nearby?",
      answer:"Yes, Girish Park and MG Road Metro Stations are very close to the PG."
    },

    {
      question:"Is WiFi available?",
      answer:"Yes, high speed WiFi facility is available for residents."
    }

  ];

  const toggleFAQ = (index) => {

    if(activeIndex === index){
      setActiveIndex(null);
    }else{
      setActiveIndex(index);
    }

  };

  return(

    <section className="faq section">

      <div className="container faq-container">

        <div className="section-heading">

          <span className="section-subtitle">
            FAQ
          </span>

          <h2>
            Frequently Asked Questions
          </h2>

        </div>

        <div className="faq-wrapper">

          {
            faqs.map((item,index)=>(

              <div
                className={
                  activeIndex === index
                  ?
                  "faq-card active"
                  :
                  "faq-card"
                }
                key={index}
              >

                <div
                  className="faq-question"
                  onClick={()=>toggleFAQ(index)}
                >

                  <h3>
                    {item.question}
                  </h3>

                  <span className="faq-icon">

                    {
                      activeIndex === index
                      ?
                      <FaMinus />
                      :
                      <FaPlus />
                    }

                  </span>

                </div>

                <div
                  className={
                    activeIndex === index
                    ?
                    "faq-answer show"
                    :
                    "faq-answer"
                  }
                >

                  <p>
                    {item.answer}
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