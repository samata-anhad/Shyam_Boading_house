import "./About.css";

export default function About(){

  return(

    <section className="about section" id="about">

      <div className="container about-container">

        <div className="about-image">

          <img
            src="/images/about.png"
            alt="Girls PG in North Kolkata"
          />

        </div>

        <div className="about-content">

          <span className="section-subtitle">
            About Shyam Boarding House
          </span>

          <h2>
            Trusted Girls PG Near Girish Park Metro Station
          </h2>

          <p>
            Shyam Boarding House is a safe and comfortable girls PG
            in North Kolkata designed specially for students and
            working women looking for a peaceful place to stay.
          </p>

          <p>
            Located near Girish Park and MG Road Metro Station,
            the PG offers excellent connectivity to colleges,
            office areas, markets, and transportation hubs.
          </p>

          <div className="about-features">

            <div className="feature-card">
              Single Sharing
            </div>

            <div className="feature-card">
              Double Sharing
            </div>

            <div className="feature-card">
              Triple Sharing
            </div>

            <div className="feature-card">
              AC & Non AC Rooms
            </div>

          </div>

        </div>

      </div>

    </section>

  );

}