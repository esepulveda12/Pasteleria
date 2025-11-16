import React from 'react';
import Navbar from '../components/Navbar';
import HeroCarousel from '../components/HeroCarousel';
import WhyChooseUs from '../components/WhyChooseUs';
import PromoGif from '../components/PromoGif';
import OurCakes from '../components/OurCakes';
import AboutUs from '../components/AboutUs';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Navbar />
      <HeroCarousel />
      <WhyChooseUs />
      <PromoGif />
      <OurCakes />
      <AboutUs />
      <Footer />
    </>
  );
};

export default Home;
