import { useState, useEffect } from 'react'
import axios from 'axios'
import './SkillHero.css'


function SkillHero() {

    const [SkillHero, setSkillHero] = useState([]);

    useEffect(() => {
        const apiBase = process.env.REACT_APP_API_URL;

        axios.get(`${apiBase}/skillhero/`)
            .then(response => {
                if (Array.isArray(response.data)) {
                    setSkillHero(response.data);
                }

            })
    }, [])


    return (

        <div className="SkillHero">
            {SkillHero.map(item => (
                <div key={item.id}
                    className="SkillHero-Container"
                    style={{ backgroundImage: `url(${item.image})` }}>

                    <div className="SkillHero-Content">
                        <div className = "SkillHero-tagline">"{item.tagline}"</div>

                        <div className = "SkillHero-Items">
                            <div className = "SkillItem">{item.item1}</div>

                            <div className = "skillDivider"></div>

                            <div className = "SkillItem">{item.item2}</div>

                            <div className = "skillDivider"></div>

                            <div className = "SkillItem">{item.item3}</div>

                            <div className = "skillDivider"></div>
                        </div>
                    </div>


                </div>
            ))}
        </div>
    )
}

export default SkillHero