import React, { useState } from 'react';
import '.././Style.css';
import { useNavigate } from 'react-router-dom';
import { Grid,  Button, Divider, Avatar, Tooltip } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import useMediaQuery from '@mui/material/useMediaQuery';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';

const Navbar = () => {
   const isMobile = useMediaQuery("(max-width:768px)");
  const history = useNavigate();

  const [showMenu, setshowMenu] = useState(false);

  const handleDonate = () => {
    history("/Donate");
  };

  const handleMenu = () => {
    setshowMenu(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleUrl = (url) => {
    history(url);
    setAnchorEl(null);
  }
  return (
      <div className='Top-Navbar'>
        <Grid container className="navbar">
          <Grid size={{ xs: 6, sm: 6, md: 4, lg: 4 }}>
          <div className="logo">
            <Link  to="/">
              {/* <img src={`${process.env.PUBLIC_URL}/assets/Logo2.png`} alt="Logo" /> */}
            </Link >
          </div>
        </Grid>
          <>
            <div className="nav-links">
              <Link  to="/" >Home</Link >
              <Link  to="/Service">Services</Link >
              <Link  to="/Gallery">Our Gallery</Link >
              <Link  to="/GetAQuote">Get A Quote</Link >
              <Link  to="/OurService">Careers</Link >
              <Link  to="/ContactUs">Contact</Link >
              <Link  to="/Testimonial">Refer & Earn</Link >
            </div>
            <div className="donate-btn">
              <button onClick={handleDonate}>Book Now »</button>
            </div>
          </>
        </Grid>
    </div>
  )
}

export default Navbar