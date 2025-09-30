import { useState, useEffect } from 'react'
import axios from 'axios'
import './SoftSkill.css'


function SoftSkill() {

    const [softskills, setsoftskills] = useState([]);

    useEffect(() => {

        const apiBase = process.env.REACT_APP_API_URL;

        axios.get(`${apiBase}/softskills/`)
            .then(response => {
                if (Array.isArray(response.data))
                    setsoftskills(response.data)
            })

    }, [])

    console.log("items of soft skills", softskills);


    return (
        <div className="Softskills">
            <div className="Softskills-heading">SOFT SKILLS</div>

            <div className="SoftSkillsContent">
                {softskills.map(item =>
                (
                    <div key={item.id} className="SoftskillsContainer">
                        <div className="softskill-title">{item.title}</div>
                        <div className="softskill-desc">{item.desc}</div>

                    </div>
                )
                )}

            </div>
        </div>
    )
}

export default SoftSkill