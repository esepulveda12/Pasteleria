import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';

const HeroCarousel = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <section>
      <div id="carouselExampleInterval" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active" data-aos="zoom-in-up">
            <div className="row justify-content-center align-items-center">
              <div className="col-6">
                <img src="/images/img/cake8.png" alt="Cake" className="d-block w-100" />
              </div>
              <div className="col contentLand">
                <div className="container">
                  <div className="row">
                    <div className="col-12 w-75">
                      <h1 className="myTittle">The best cakes in Bogota</h1>
                    </div>
                    <div className="col-12 w-75">
                      <p>
                        Welcome to our world of irresistible delights, where every bite is a unique experience. 
                        In the heart of Bogotá, we invite you to explore an exquisite selection of cakes that 
                        will delight your palate and capture your heart.
                      </p>
                      <Link to="/contact">
                        <button className="myButton">Buy now!</button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item" data-bs-interval="2000">
            <div className="row justify-content-center align-items-center">
              <div className="col-6">
                <img src="/images/img/cake9.png" alt="Cake" className="d-block w-100" />
              </div>
              <div className="col contentLand">
                <div className="container">
                  <div className="row">
                    <div className="col-12 w-75">
                      <h1 className="myTittle">Place Your Order Now:</h1>
                    </div>
                    <div className="col-12 w-75">
                      <p>
                        Don't miss the opportunity to taste the best cakes in the city. Place your order now 
                        and immerse yourself in a sweet experience you'll always remember. Welcome to the world 
                        of extraordinary cakes in Bogotá!
                      </p>
                      <Link to="/contact">
                        <button className="myButton">Buy now!</button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="carousel-item">
            <div className="row justify-content-center align-items-center">
              <div className="col-6">
                <img src="/images/img/cake7.png" alt="Cake" className="d-block w-100" />
              </div>
              <div className="col contentLand">
                <div className="container">
                  <div className="row">
                    <div className="col-12 w-75">
                      <h1 className="myTittle">Your Sweet Experience Begins Here:</h1>
                    </div>
                    <div className="col-12 w-75">
                      <p>
                        Let us take you on a journey of unforgettable flavors. Whether you're celebrating a 
                        special moment or simply want to sweeten your day, our cakes are the perfect choice. 
                        Discover why we are recognized as the master bakers of Bogotá.
                      </p>
                      <Link to="/contact">
                        <button className="myButton">Buy now!</button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <button 
          className="carousel-control-prev" 
          type="button" 
          data-bs-target="#carouselExampleInterval" 
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button 
          className="carousel-control-next" 
          type="button" 
          data-bs-target="#carouselExampleInterval" 
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </section>
  );
};

export default HeroCarousel;
