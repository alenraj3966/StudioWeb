import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import '.././Style.css';
import BlurText from '../../Reactbits/BlurText/BlurText'

const FeatureShot = () => {
  const baseURL = "/assets/";

  const images = [
    baseURL + "F1.jpg",
    baseURL + "F2.jpg",
    baseURL + "F3.jpg",
    baseURL + "F5.jpg",
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 1500,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="quote-container">
      <p className="quote-title"><BlurText animateBy="words" direction="top" text="Featured Shots"/></p>
      <div className="slider-container">
        <Slider {...settings}>
          {images.map((src, index) => (
            <div key={index} className="slider-image-wrapper">
              <img src={src} alt={`Slide ${index + 1}`} className="slider-image" />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default FeatureShot;
