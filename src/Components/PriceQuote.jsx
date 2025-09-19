import React from 'react'
import '.././Style.css';
import { useLocation } from 'react-router-dom'
import BlurText from '../../Reactbits/BlurText/BlurText';
import { Grid, Card, CardContent, CardMedia, Typography, Button } from "@mui/material";

const PriceQuote = () => {
const location = useLocation();
    const Wedding = [
        {
            title: "Basic Moment",
            image: "src/assets/SR1.jpg",
            Desc : [
                "Traditional Photography",
                "Traditional Videography",
                "12x36 Premium Album",
                "4k Wedding Video",
               "Pendrive with Box"

            ],
            price : "₹30,000"
        },
        {
            title: "Essential Momories",
            image: "src/assets/SR1.jpg",
            Desc : [
                "Traditional Photography",
                "Traditional Videography",
                "12x36 Premium Album",
                "4k Wedding Video",
               "Pendrive with Box"

            ],
            price : "₹39,000"
        },
        {
            title: "Premium Highlights",
            image: "src/assets/SR1.jpg",
            Desc : [
                "Traditional Photography",
                "Traditional Videography",
                "12x36 Premium Album",
                "4k Wedding Video",
               "Pendrive with Box"
            ],
            price : "₹75,000"

        },
      
    ];
    return (
        <div className="margin_Top">
            <div className="quote-container">
                <p className="quote-title"> <BlurText animateBy="words" direction="top" text="Get The Quote" /></p>
            </div>

{location.state.params === 1 && (
            <div style={{ padding: "40px" }}>
                <Grid container spacing={3}>
                    {Wedding.map((card, index) => (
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
                                  
                                    <Typography
                                        variant="body2"
                                        sx={{
                                            fontFamily: "Georgia, serif",
                                            textAlign: "left",
                                        }}
                                    >
                                       <ul>
                                          {card.Desc.map((elem)=>(
                                        <li>{elem}</li>
                                           ))}
                                       </ul>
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
            )}
        </div>
    )
}

export default PriceQuote