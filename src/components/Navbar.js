import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <header>
      <nav className="navbar navbar-expand-lg bg-transparent">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img src="/images/img/logo4.png" alt="Bits Cake Logo" width="150px" />
          </Link>
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarSupportedContent" 
            aria-controls="navbarSupportedContent" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">
                  <button className="myButton">Home</button>
                </Link>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about-us">
                  <button className="myButton">About</button>
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#our-cakes">
                  <button className="myButton">Our Cakes</button>
                </a>
              </li>
            </ul>
            <div className="icons">
              <button className="myButton"><i className="fa-solid fa-user"></i></button>
              <button className="myButton"><i className="fa-solid fa-heart"></i></button>
              <button className="myButton"><i className="fa-solid fa-cart-shopping"></i></button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
