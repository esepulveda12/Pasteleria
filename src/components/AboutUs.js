import React, { useEffect } from 'react';
import AOS from 'aos';

const AboutUs = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <section id="about-us">
      <div className="container">
        <h1 className="myTittle text-center mt-4" data-aos="flip-right" data-aos-duration="5000">
          About us
        </h1>
        <div className="row">
          <div className="col">
            <p className="text-center mt-5" data-aos="zoom-out-down" data-aos-duration="5000">
              At Bit´s cake, we celebrate special moments by offering unique and memorable cakes for 
              birthdays, weddings, and corporate events. Our commitment to customer satisfaction is 
              reflected in our personalized and friendly service. Your joy is our greatest reward.
              <br /><br />
              Choose Bits cake for an exquisite blend of taste and artistry. Discover the magic of our 
              cakes today!
            </p>
          </div>
          <div className="col">
            <img src="/images/img/cake10.png" alt="About Us" className="img-fluid" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
