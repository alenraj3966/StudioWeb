import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Components/Home';
import Quote from './Components/Quote'
import FeatureShot from './Components/FeatureShot'
import Footer from './Components/Footer'
import Service from './Components/Service'
import GetAQuote from './Components/GetAQuote'
import PriceQuote from './Components/PriceQuote'
import Contact from './Components/Contact'



function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Quote" element={<Quote />} />
        <Route path="/Feature" element={<FeatureShot />} />
        <Route path="/Service" element={<Service />} />
        <Route path="/GetAQuote" element={<GetAQuote />} />
        <Route path="/PriceQuote" element={<PriceQuote />} />
        <Route path="/ContactUs" element={<Contact />} />
      </Routes>
      <Footer/>
    </Router>
    </div>
  )
}

export default App
