import "./Gallery.css";

export default function Gallery(){

  const galleryImages = [
    "/images/1.png",
    "/images/2.png",
    "/images/3.png",
    "/images/4.png",
    "/images/5.png",
    "/images/6.png",
    "/images/7.png",
    "/images/8.png",
    "/images/9.png",
    "/images/10.png",
    "/images/11.png",
    "/images/12.png",
    "/images/10.png",
    "/images/11.png",
    "/images/12.png",  "/images/10.png",
    "/images/13.png",
    "/images/14.png",
  ];

  return(

    <section className="gallery section">

      <div className="container">

        <div className="section-heading">

          <span className="section-subtitle">
            Gallery
          </span>

          <h2>
            Explore Shyam Boarding House
          </h2>

        </div>

        <div className="gallery-grid">

          {
            galleryImages.map((image,index)=>(

              <div className="gallery-item" key={index}>

                <img
                  src={image}
                  alt="Girls PG Kolkata"
                />

              </div>

            ))
          }

        </div>

      </div>

    </section>

  );

}