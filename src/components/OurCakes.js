import React, { useEffect } from 'react';
import AOS from 'aos';

const CakeCard = ({ image, title, description, price }) => {
  return (
    <div className="col-lg-3 col-sm-12">
      <div className="card mb-3 bg-transparent border-0" data-aos="fade-up" data-aos-anchor-placement="center-center">
        <img src={image} className="card-img-top" alt={title} />
        <div className="card-body myCard">
          <div className="row">
            <h5 className="card-title myTittleCard col">{title}</h5>
            <i className="fa fa-heart col" style={{ color: '#a7577b' }}></i>
          </div>
          <div className="row">
            <p className="card-text col">{description}</p>
            <h6 className="myTittleCard col">${price}</h6>
          </div>
          <button className="buttonCard">
            <svg className="stars" viewBox="0 0 353 178" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M271 37.9914C289.244 33.3118 295.91 27.0769 299.991 9C305.137 29.7552 312.313 36.1206 331.104 40.1127C312.194 43.8462 305.081 49.4282 302.113 69.1041C296.925 50.845 289.057 44.9589 271 37.9914Z"></path>
              <path d="M254.852 83.012C245.919 73.8857 239.998 72.0853 228 75.817C238.443 65.759 239.748 59.3874 235.721 47C244.325 56.8385 250.014 59.1225 262.574 54.195C253.611 63.4315 252.822 70.0469 254.852 83.012Z"></path>
              <path d="M275.626 97.3875C278.179 88.2512 277.138 83.7734 270.281 77.4407C280.63 80.423 285.214 78.8959 291.687 71.7049C288.553 80.8937 289.197 85.4019 297.032 91.6517C287.761 89.3164 283.212 91.2658 275.626 97.3875Z"></path>
            </svg>
            Buy now
          </button>
        </div>
      </div>
    </div>
  );
};

const OurCakes = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  const cakes = [
    { image: '/images/img/cake1.png', title: 'Chocolate Cake', description: 'chocolate cake', price: 200 },
    { image: '/images/img/cake11.png', title: 'Chocolate Cake', description: 'chocolate cake', price: 200 },
    { image: '/images/img/cake3.png', title: 'Chocolate Cake', description: 'chocolate cake', price: 200 },
    { image: '/images/img/cake4.png', title: 'Chocolate Cake', description: 'chocolate cake', price: 200 },
    { image: '/images/img/cake5.png', title: 'Chocolate Cake', description: 'chocolate cake', price: 200 },
    { image: '/images/img/cake6.png', title: 'Chocolate Cake', description: 'chocolate cake', price: 200 },
    { image: '/images/img/cake13.png', title: 'Chocolate Cake', description: 'chocolate cake', price: 200 },
    { image: '/images/img/cake12.png', title: 'Chocolate Cake', description: 'chocolate cake', price: 200 }
  ];

  return (
    <section id="our-cakes">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <h1 className="myTittle mt-5" data-aos="flip-right" data-aos-duration="5000">
              Our Cakes
            </h1>
          </div>
          <div className="row justify-content-center align-items-center gap">
            {cakes.map((cake, index) => (
              <CakeCard 
                key={index}
                image={cake.image}
                title={cake.title}
                description={cake.description}
                price={cake.price}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurCakes;
