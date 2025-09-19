import React, { useEffect, useState } from 'react';
import '.././Style.css';
import { Card, CardContent, CardHeader, Typography, Paper, Box, Grid } from '@mui/material';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import HandshakeIcon from '@mui/icons-material/Handshake';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { useNavigate } from 'react-router-dom'
import BlurText from '../../Reactbits/BlurText/BlurText'
import Quote from './Quote';
import FeatureShot from './FeatureShot';
import PhotoGraphService from './PhotoGraphService';
import CircularGallery from '../../Reactbits/CircularGallery/CircularGallery'

const Home = () => {
  const history = useNavigate();
  const baseURL = "src/assets/";
  //process.env.PUBLIC_URL + "/assets/";

  const images = [
    baseURL + "H1.jpg",
    baseURL + "H2.jpg",
    baseURL + "h4.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 3000); // change every 3 seconds
    sessionStorage.setItem("PageTitle", 'Home');

    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <AccessibilityNewIcon sx={{ fontSize: 40, color: '#1E88E5' }} />,
      title: 'TO THE SOCIETY',
      description:
        'To actively organize and implement awareness campaigns and rallies aimed at reducing stigma surrounding mental health within the community. We are committed to supporting and advancing the objectives of the National Mental Health Programme, fostering greater understanding, acceptance, and inclusion for individuals affected by mental health conditions.',
      background: '#F1F6FD',
    },
    {
      icon: <HandshakeIcon sx={{ fontSize: 40, color: '#2E7D32' }} />,
      title: 'TO THE NEEDY',
      description:
        'To establish mobile care units providing essential mental health services, reaching underserved populations. We are dedicated to rescuing and supporting abandoned, homeless, and socially marginalized individuals living with mental health challenges, offering them compassionate care and hope for reintegration into society.',
      background: '#EDF9F0',
    },

  ];

  const handleDonate = () => {
    history('/Donate');
  }
  const blurTexts = [
    "Empowering minds, transforming lives!",
    "Together for mental health awareness.",
    "Hope, healing, and humanity.",
  ];

  return (
    <div className="margin_Top">
      <div className="carousel" >
        {/* <div className="overlay"></div> */}
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Slide ${index + 1}`}
            className={`carousel-img ${index === currentIndex ? "active" : ""}`}
          />
        ))}

        <div className="carousel-content">
          <BlurText
            key={currentIndex}
            text={blurTexts[currentIndex]}
            delay={150}
            animateBy="words"
            direction="top"
            className="BlurText"
          />
        </div>
      </div>

      {/* Get the  Quote */}
      <Quote />

       <div className="quote-container">
      <p className="quote-title" style={{marginBottom:"-100px"}}><BlurText animateBy="words" direction="top" text="Latest Blog Post"/></p>
     <div style={{ height: "600px", position: "relative" }}>
        <CircularGallery
          bend={3}
          textColor="#ffffff"
          borderRadius={0.05}
          scrollEase={0.02}
        />
      </div>
      </div>
      
      {/* Our Photography Services */}
      <PhotoGraphService />

      <div className="quote-container">
        <p className="Text-title">Why Work with Our Team ?</p>
        <Typography variant="body1" className="text-description">
        Our photographic team is different from others because of its distinctive and individual style. Because we approach our work differently and have a signature style, the images provide a stunning look and are memorable. The photography industry requires a high level of creativity and innovation. 
        This year, our organization continuously pushed the envelope by experimenting with new technologies.
        </Typography>
  <Typography variant="body1" className="text-description">
    I seek authentic, meaningful moments that tell your story. I keep you comfortable with a personalized, relaxed approach.
     I will take care of everything from planning to delivering beautiful, timeless photos.
  </Typography>
      </div>
      

      <div className="hero">
      <div className="hero-overlay">
        <h1>Best Wedding Photography in Chennai</h1>
        <button className="quote-btn">Get A Quote</button>
      </div>
    </div>

     {/* Feature shot */}
      <FeatureShot />

    </div>
  )
}

export default Home