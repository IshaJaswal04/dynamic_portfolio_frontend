import {useState, useEffect} from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import axios from "axios";

function Navbar({ items }) {

   const[logo, setlogo] = useState([]);
   const[isOpen, setIsOpen] = useState(false);

   useEffect(() => {

    const apiBase = process.env.REACT_APP_API_URL;

    axios.get(`${apiBase}/logo/`)
     .then(response => {
        if(Array.isArray(response.data))
            setlogo(response.data)
     })

    
   },[])

   
    return (
        <nav className="navbar">

            {logo.map(item => (
                <div key = {item.id} className = "navbar-logo">
                    <img src = {item.logo} alt = "logo" className = "logo"/>
                </div>
            ))}

            <div className = {`hamburger ${isOpen? "active" : ""}`}
             onClick={() => setIsOpen(!isOpen)}>

                <span></span>
                <span></span>
                <span></span>
             </div>


            <ul className={`navbar-list ${isOpen ? "open" : ""}`}>


                {items.map(item => (

                    <li key={item.id}>

                        <Link to={item.link} className="navbar-link" onClick = {() => window.scrollTo({top: 0, behavior: "smooth"})}>
                            <div className="navbar-content">{item.name}</div>
                        </Link>
                    </li>
                ))}
            </ul>

            
        </nav>
    );
}

export default Navbar;
