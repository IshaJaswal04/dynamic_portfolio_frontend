import React from 'react'
import "./HeroSection.css"
import { Link } from "react-router-dom"


function HeroSection({ items }) {

  return (
    <div className="HeroSection">
      {/* //   <ul className="Hero-list"> */}
      {items.map(item => (
        <div  key={item.id}>

        <div 
          className="HeroSection-Content" 
          style={{ backgroundImage: `url(${item.background_image})` }}>

            <div className="HeroSection-Right">
              <img src={item.profile_image} alt="Profile" className="Catimage" />

            </div>

            <div className="HeroSection-Left">
              <div className="SubHeading">{item.subHeading}</div>
              <div className="Heading"><span>{item.bigHeading}</span></div>
              <div className="Tagline">{item.Tagline}</div>

              <div className="HeroButton">
                <Link to="/contact">
                  <button className="Button">{item.buttonText}</button>
                </Link>

              </div>

            </div>



          </div>



        </div>
      ))}
      {/* //   </ul> */}


    </div>
  )
}

export default HeroSection