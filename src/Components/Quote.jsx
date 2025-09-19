import React from 'react'
import '.././Style.css';
import { Grid,  Button, Divider, Avatar, Tooltip } from '@mui/material';
import BlurText from '../../Reactbits/BlurText/BlurText'
import { useNavigate } from 'react-router-dom';


const Quote = () => {

  var history = useNavigate();

    const events = [
    "Wedding",
    "Pre/Post Wedding Shoot",
    "Engagement",
    "Baby Shower",
    "Birthday",
    "Puberty",
    "Corporate Event",
    "Other",
  ];

  const handleEvent = (e,index) =>{
    history("/PriceQuote", { state: { params : index } })
  };

  return (
    <div>
         <div className="quote-container">
      <p className="quote-title"> <BlurText animateBy="words" direction="top" text="Get The Quote"/></p>
      <p className="quote-subtitle">Select Your Event Type</p>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
      <div className="event-Buttons">
        {/* <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
        <Button  className="event-Button">Wedding</Button>
        </Grid>
         <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
       <Button  className="event-Button">Pre/Post Wedding Shoot</Button>
       </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
       <Button  className="event-Button">Engagement</Button>
       </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
       <Button  className="event-Button">Baby Shower</Button>
       </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
       <Button  className="event-Button">Birthday</Button>
       </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
       <Button  className="event-Button">Puberty</Button>
       </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
       <Button  className="event-Button">Corporate Event</Button>
       </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
       <Button  className="event-Button">Other</Button>
         </Grid>
        </Grid> */}

         <Grid container spacing={2}>
          {events.map((elem,index)=>(
          <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
        <Button  className="event-Button" onClick={(e)=>handleEvent(e,index)}>{elem}</Button>
        </Grid>
        ))}
        </Grid>
      </div>
       </Grid>
      </Grid>
    </div>
    </div>
  )
}

export default Quote