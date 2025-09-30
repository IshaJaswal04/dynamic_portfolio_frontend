import { useState, useEffect } from 'react'
import axios from 'axios'
import './contacthero.css'

function ContactHero() {

    const [hero, sethero] = useState([]);

    useEffect(() => {
        const apiBase = process.env.REACT_APP_API_URL;

        axios.get(`${apiBase}/contacthero/`)
            .then(response => {
                if (Array.isArray(response.data))
                    sethero(response.data)
            })


    }, [])


    return (
        <div className="ContactHero">
            {hero.map(item => (
                <div key={item.id} className="ContactHero-Container" style={{ backgroundImage: `url(${item.image})` }}>

                    <div className = "ContactHero-Content">

                        <div className = "contacthero-title">{item.title}</div>
                        <div className = "contacthero-desc">"{item.desc}"</div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ContactHero