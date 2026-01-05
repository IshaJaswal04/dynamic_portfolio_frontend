import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'
import './CTA.css'

function CTA() {

    const [CTA, setCTA] = useState([]);

    useEffect(() => {
        const apiBase = process.env.REACT_APP_API_URL;

        axios.get(`${apiBase}/cta/`)
            .then(response => {
                if (Array.isArray(response.data))
                    setCTA(response.data)
            })

    }, [])

    return (
        <div className="CTAbout">
            {CTA.map(item => (
                <div key={item.id} className="AboutCTA" style={{ backgroundImage: `url(${item.image})` }}>
                    <div className="AboutCTA-Content">
                        <div className="CTA-Text">{item.text}</div>
                        <div className="btn-container">
                            <div className="CTA-Button">
                                <Link to="https://dynamic-portfolio-frontend-iota.vercel.app/contact"><button className="cta-btn">{item.button_text}</button></Link>
                            </div>
                            <div className="CTA-Button">
                                <Link to={item.resume}><button className="cta-btn">Download Resume</button></Link>
                            </div>
                        </div>

                    </div>
                </div>
            ))}
        </div>
    )

}

export default CTA;