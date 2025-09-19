import React from 'react'
import '.././Style.css';
import { useNavigate } from 'react-router-dom'
import BlurText from '../../Reactbits/BlurText/BlurText';
import { Grid, Card, CardContent, CardMedia, Typography, Button } from "@mui/material";
import Quote from './Quote';

const GetAQuote = () => {
  return (
     <div className="margin_Top">

         {/* <div className="quote-container">
                <p className="quote-title"> <BlurText animateBy="words" direction="top" text="Get A Quote" /></p>
            </div> */}

             {/* Get the  Quote */}
      <Quote />

    </div>
  )
}

export default GetAQuote