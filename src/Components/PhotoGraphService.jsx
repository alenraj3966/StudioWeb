import React from 'react';
import '.././Style.css';
import { Grid, CardContent, Card, Typography, Tooltip } from '@mui/material';
import BlurText from '../../Reactbits/BlurText/BlurText'

const PhotoGraphService = () => {

    const services = [
        {
            title: "Wedding Photography",
            description:
                "Timeless and elegant photography to preserve your wedding memories forever.",
            image: "/assets/F1.jpg",
        },
        {
            title: "Wedding Films",
            description:
                "Cinematic storytelling that captures the emotions and magic of your special day.",
            image: "/assets/F2.jpg",
        },
        {
            title: "Pre/ Post Wedding",
            description:
                "Beautifully crafted moments that celebrate your journey before and after the big day.",
            image: "/assets/F1.jpg",
        },
        {
            title: "Lifestyle Photography",
            description:
                "Artistic and candid shots that showcase your unique personality and style.",
            image: "/assets/F2.jpg",
        },
        {
            title: "Engagement Films",
            description:
                 "Cinematic storytelling that brings your love story to life before the big day.",
            image: "/assets/F1.jpg",
        },
        {
            title: "Engagement Photography",
            description:
                 "Cherishing love and emotions with beautifully captured pre-wedding moments.",
            image: "/assets/F2.jpg",
        },
        {
            title: "Corporate Films",
            description:
                 "Professional storytelling through compelling visuals that elevate your brand.",
            image: "/assets/F2.jpg",
        },
        {
            title: "Events",
            description:
                 "Capturing the essence of every celebration with stunning, high-quantity photography.",
            image: "/assets/F2.jpg",
        },
    ];

    return (
        <div>
            <div className="quote-container">
                <p className="quote-title"><BlurText animateBy="words" direction="top" text="Our Photography Services"/></p>
                {/* <Grid container>
                    <Grid size={{ xs: 12, sm: 12, md: 12, lg: 12 }}>
                        <div>
                             <Grid container>
                            <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                            <Card className="photo-card">
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                                        <img
                                            src="/assets/F1.jpg"
                                            alt="Wedding Photography"
                                            className="card-image"
                                        />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }}>
                                        <CardContent className="card-text">
                                            <Typography variant="h5" className="card-title">
                                                Wedding Photography
                                            </Typography>
                                            <Typography variant="body1" className="card-description">
                                                Timeless and elegant photography to preserve your wedding memories forever.
                                            </Typography>
                                        </CardContent>
                                    </Grid>
                                </Grid>
                            </Card>
                            </Grid>
                            </Grid>
                        </div>
                    </Grid>
                </Grid> */}

                <Grid container spacing={4} justifyContent="center" className="wedding-container">
                    {services.map((service, index) => (
                        <Grid size={{ xs: 12, sm: 12, md: 6, lg: 6 }} key={index}>
                            <Card className="service-card">
                                <Grid container>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 4 }}>
                                        <img src={service.image} alt={service.title} className="card-image" />
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 12, md: 6, lg: 8 }}>
                                        <CardContent>
                                            <div style={{justifyContent:"center",alignItems:"center",marginTop:"100px"}}>
                                            <Typography variant="h5" className="card-title">
                                                {service.title}
                                            </Typography>
                                            <Typography variant="body1" className="card-description">
                                                {service.description}
                                            </Typography>
                                            </div>
                                        </CardContent>
                                    </Grid>
                                </Grid>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </div>
        </div>
    )
}

export default PhotoGraphService