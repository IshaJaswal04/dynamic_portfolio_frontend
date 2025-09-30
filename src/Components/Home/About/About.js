import React from 'react'
import { Link } from 'react-router-dom'
import "./About.css"


function About({ items }) {
  console.log("About:", items);
  return (
    
      <div className="AboutSection">
        <ul className="About-list">
          {items.map(item => (
            <li key={item.id}>

              <div className="About-Content">
                <div className="AboutCard-Left">
                  <div className="About-Card">
                    <img src={item.profile_image} alt="About Profile" className="Aboutimg" />
                    <div className="title">{item.title}</div>
                    <div className="subtitle">{item.subtitle}</div>
                  </div>

                </div>

                <div className="About-Right" style={{ backgroundImage: `url(${item.background_image})` }}>
                  <div className = "AboutRight-Content">
                  
                  <div className="bio">{item.bio}</div>
                  <div className="bio1">{item.bio1}</div>
                  <div className="bio2">{item.bio2}</div>
                  <div className="bio3">{item.bio3}</div>

                  </div>

                  <div className="Button-Container">
                    <Link to ={item.resume} target="_blank" rel="noopener noreferrer" download>
                      <button className="About-btn">{item.button_text}</button>
                    </Link>
                   
                  </div>
                </div>

              </div>

            </li>
          ))}
        </ul>
      </div>

    
  )
}

export default About