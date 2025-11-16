import React, { useEffect } from 'react';
import AOS from 'aos';

const PromoGif = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <section>
      <div className="mt-5 mb-5">
        <img 
          src="/images/img/gifpromo.gif" 
          alt="Promo" 
          className="img-fluid" 
          data-aos="zoom-in-up" 
          data-aos-duration="5000" 
        />
      </div>
    </section>
  );
};

export default PromoGif;
