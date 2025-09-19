import React from 'react'
import '.././Style.css';
import { useNavigate } from 'react-router-dom'
import BlurText from '../../Reactbits/BlurText/BlurText';
import { Grid, Card, CardContent, CardMedia, Typography, Button } from "@mui/material";

const Service = () => {


    const cardsData = [
        {
            title: "Pre/Post Wedding",
            image: "src/assets/SR1.jpg",
        },
        {
            title: "Engagement Photography",
            image: "src/assets/SR1.jpg",
        },
        {
            title: "Wedding Photography",
            image: "src/assets/SR1.jpg",
        },
        {
            title: "maternity Photography",
            image: "src/assets/SR1.jpg",
        },
        {
            title: "BirthDay Photography",
            image: "src/assets/SR1.jpg",
        },
        {
            title: "Puberty Photography",
            image: "src/assets/SR1.jpg",
        },
        {
            title: "Corporate Photography",
            image: "src/assets/SR1.jpg",
        },
    ];

    return (
        <div className="margin_Top">

            <div className="quote-container">
                <p className="quote-title"> <BlurText animateBy="words" direction="top" text="Our Service" /></p>
            </div>

            <div style={{ padding: "40px" }}>
                <Grid container spacing={3}>
                    {cardsData.map((card, index) => (
                        <Grid size={{ xs: 6, sm: 6, md: 4, lg: 4 }} key={index}>
                            <Card
                                sx={{
                                    borderRadius: "12px",
                                    boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                                    overflow: "hidden",
                                    height: "100%",
                                    transition: "transform 0.3s ease",
                                    "&:hover": {
                                        transform: "translateY(-8px)",
                                    },
                                }}
                            >
                                <CardMedia
                                    component="img"
                                    height="200"
                                    image={card.image}
                                    alt={card.title}
                                />
                                <CardContent>
                                    <Typography
                                        variant="body1"
                                        sx={{
                                            fontFamily: "Georgia, serif",
                                            fontWeight: "bold",
                                            textAlign: "center",
                                        }}
                                    >
                                        {card.title}
                                    </Typography>
                                </CardContent>
                                 <div className="book_button">
                                <Button > Book Now</Button>
                                 </div>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </div>
        </div>
    )
}

export default Service