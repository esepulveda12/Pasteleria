import React, { useEffect } from 'react';
import AOS from 'aos';

const WhyChooseUs = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  const features = [
    { image: '/images/img/cake10.png', title: 'Premium Quality', description: 'Some quick example text to build on the card title and make up the bulk of the card\'s content.' },
    { image: '/images/img/cake3.png', title: 'Exquisite Variety', description: 'Some quick example text to build on the card title and make up the bulk of the card\'s content.' },
    { image: '/images/img/cake5.png', title: 'Art in Every Slice', description: 'Some quick example text to build on the card title and make up the bulk of the card\'s content.' },
    { image: '/images/img/cake11.png', title: 'Crafted with Passion', description: 'Some quick example text to build on the card title and make up the bulk of the card\'s content.' }
  ];

  return (
    <section>
      <h1 className="myTittle text-center mb-5 mt-5" data-aos="flip-right" data-aos-duration="5000">
        Why choose us?
      </h1>
      <div className="container">
        <div className="row row-cols-1 row-cols-sm-12 row-cols-md-4 gap justify-content-center align-items-center">
          {features.map((feature, index) => (
            <div className="col" key={index}>
              <div className="card bg-transparent border-0" data-aos="zoom-in-up" data-aos-duration="5000">
                <img src={feature.image} alt={feature.title} />
                <div className="card-body myCard">
                  <h5 className="card-title myTittleCard">{feature.title}</h5>
                  <p className="card-text">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
