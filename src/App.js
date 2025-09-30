import React, { useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Navbar from "../src/Components/Navbar/Navbar"
import Footer from "../src/Components/Footer/Footer"
import Home from "../src/Pages/Home"
import About from "../src/Pages/About"
import SkillPage from "../src/Pages/Skill"
import Contact from "../src/Pages/Contact"
import {Route,Routes } from "react-router-dom"
import axios from "axios"

function App() {
  const [navbarItems, setNavbarItems] = useState([]);
  const [footerItems, setfooterItems] = useState([])
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiBase = process.env.REACT_APP_API_URL;
    axios.get(`${apiBase}/navbar/`)
      .then(res => {
        if (Array.isArray(res.data)) {
          setNavbarItems(res.data);
        }
      })
      .catch(err => {
        console.error("Error loading navbar:", err);
      })
      .finally(() => {
        setLoading(false);
      });

    axios.get(`${apiBase}/footer/`)
      .then(res => {
        if (Array.isArray(res.data)) {
          setfooterItems(res.data);
        }
      })

      .catch(err => {
        console.error("Error Loading footer:", err);
      })

      .finally(() => {
        setLoading(false);
      });



  }, []);

  if (loading) {
    return <p>Loading page...</p>;
  }

  return (
    <div>
      
        <Navbar items={navbarItems} />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skill" element={<SkillPage />} />
          <Route path="contact" element={<Contact />} />
        </Routes>


        <Footer items={footerItems}
          items2={navbarItems}
        />
        
       
    </div>
  );
}

export default App;
