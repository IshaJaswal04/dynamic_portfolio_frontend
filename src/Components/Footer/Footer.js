import {useState, useEffect} from 'react'
import "./Footer.css"
import axios from 'axios'
import { Link } from "react-router-dom"


function Footer({ items, items2 }) {
  
  const[Footerlogo, setFooterlogo] = useState([]);

  useEffect(() => {

    const apiBase = process.env.REACT_APP_API_URL;

    axios.get(`${apiBase}/logo/`)
     .then(response => {
        if(Array.isArray(response.data))
            setFooterlogo(response.data)
     })

    
   },[])


  return (
    <div className="footer">
      <ul className="footer-list">
        {items.map(item => (
          <ul key={item.id}>

            <div className = "footer-Content">

            <div className = "footer-logo">
              {Footerlogo.map(item => (
                <div key = {item.id} className = "Footerlogo">
                  <img src = {item.logo}  alt = "footer-logo" className = "foot-logo"/>
                
                </div>
              ))}

            </div>

            

              <div className="Info">
                <h2>{item.heading}</h2>
                <li className="Info-list">{item.name}</li>
                <li className="Info-list">{item.email}</li>
                <li className="Info-list">{item.phone}</li>
              </div>

              <div className="Quick-Links">
                <h2>{item.heading2}</h2>

                <div className="Links">
                  {items2.map(item => (
                    <li key={item.id}>
                      <Link to={item.link} className="link"  onClick={() => window.scrollTo(0, 0)}>
                        <div className = "content">{item.name}</div>
                      </Link>
                    </li>
                  ))}

                </div>




              </div>

              <div className="Follow">
                <h2>{item.heading3}</h2>
                <div className="icon">

                  {item.icon && (
                    <li className="footer-icon">
                      <img src={item.icon} alt="Linkedin Icon" width="40" height="40" />
                    </li>

                  )}
                  <div className="icon-desc">
                    <Link to = {item.Linkdinlink} className = "sociallink">
                    {item.icon_desc}
                    </Link>
                  </div>
                </div>

                <div className="icon">
                  {item.icon2 && (
                    <li className="footer-icon">
                      <img src={item.icon2} alt="Github Icon" width="50" height="50"  />
                    </li>
                  )}

                  <div className="icon-desc">
                    <Link to = {item.Gitlink} className = "sociallink">
                    {item.icon2_desc}
                    </Link>
                  </div>

                </div>

              </div>
            </div>

          </ul>
        ))}

      </ul>

    </div>
  )
}

export default Footer