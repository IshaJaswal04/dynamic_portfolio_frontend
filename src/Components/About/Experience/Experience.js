import { useState, useEffect } from 'react'
import axios from "axios"
import { motion } from "framer-motion"
import "./Experience.css"


function Experience() {
    const [Experience, setExperience] = useState([]);
    const [Education, setEducation] = useState([]);


    useEffect(() => {

        const apiBase = process.env.REACT_APP_API_URL;
        axios.get(`${apiBase}/experience/`)
            .then(response => {
                if (Array.isArray(response.data))
                    setExperience(response.data);
            })

        axios.get(`${apiBase}/education/`)
            .then(response => {
                if (Array.isArray(response.data))
                    setEducation(response.data)
            })

    }, [])


    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.35, delayChildren: 0.9 }
        }
    };


    const itemVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1, y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <div className="Big-container">
            <div className="Experience-Container">

                <motion.div
                    className="Education"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >


                    <motion.h2
                        variants={itemVariants}>Education</motion.h2>
                    <div className="timeline">
                        {Education.map(item => (
                            <motion.div key={item.id} className="timeline-item"
                                variants={itemVariants}
                            >
                                <div className="timeline-dot"></div>

                                <div className="timeline-content">
                                    <span className="timeline-date">{item.date}</span>
                                    <h3 className="timeline-title">{item.title}</h3>
                                    <p className="timeline-desc">{item.description}</p>
                                </div>

                            </motion.div>

                        ))}

                    </div>

                </motion.div>

                {/* <div className = "divider"></div> */}

                <motion.div className="Experience"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}>
                    <motion.h2
                        variants={itemVariants}
                    >Experience</motion.h2>
                    {Experience.map((item) => (
                        <motion.div key={item.id}
                            className="experience-card"
                            variants={itemVariants}
                        >
                            <span className="date">{item.date}</span>
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

        </div>
    )

}


export default Experience