import { useState, useEffect } from 'react';
import "./Skill.css";
import axios from 'axios';
import { motion } from "framer-motion"


function Skill({ items }) {

    const [SkillData, setSkillData] = useState([]);
    useEffect(() => {
        const apiBase = process.env.REACT_APP_API_URL;



        axios.get(`${apiBase}/skill/`)
            .then(response => {
                if (Array.isArray(response.data)) {
                    setSkillData(response.data);
                }
            })
    }, [])


    const fadeUpVariant = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
    };

    return (
        <div className="Skills-container" >
            <div className="Skill-List">
                {SkillData.map(item => (

                    <div className="Items" key={item.id} style={{ backgroundImage: `url(${item.background_image})` }}>

                        <div className="Tech-stack" >
                            <div className="Tech-title">
                                {item.title}
                            </div>


                            <div className="Container1">
                                <motion.div
                                    className="container"
                                    variants={fadeUpVariant}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: false, amount: 0.2 }}>

                                    <div className="containerContent">

                                        <div className="Content-title">
                                            {item.category}
                                        </div>

                                        <div className="name">{item.one_name1}</div>
                                        <div className='skill-bar'>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.one_level1}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.one_level1}%</div>
                                        </div>


                                        <div className="name">{item.one_name2}</div>
                                        <div className='skill-bar'>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.one_level2}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.one_level2}%</div>
                                        </div>


                                        <div className="name">{item.one_name3}</div>
                                        <div className='skill-bar'>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.one_level3}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.one_level3}%</div>
                                        </div>


                                        <div className="name">{item.one_name4}</div>
                                        <div className='skill-bar'>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.one_level4}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.one_level4}%</div>
                                        </div>


                                        <div className="name">{item.one_name5}</div>
                                        <div className='skill-bar'>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.one_level5}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.one_level5}%</div>
                                        </div>
                                    </div>

                                </motion.div>

                                <motion.div
                                    className="container"
                                    variants={fadeUpVariant}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: false, amount: 0.2 }}
                                >

                                    <div className="containerContent">
                                        <div className="Content-title">
                                            {item.category2}
                                        </div>

                                        <div className="name">{item.two_name1}</div>
                                        <div className='skill-bar'>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.two_level1}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.two_level1}%</div>
                                        </div>


                                        <div className="name">{item.two_name2}</div>
                                        <div className='skill-bar'>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.two_level2}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.two_level2}%</div>
                                        </div>


                                        <div className="name">{item.two_name3}</div>
                                        <div className='skill-bar'>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.two_level3}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.two_level3}%</div>
                                        </div>

                                    </div>

                                </motion.div>

                                <motion.div
                                    className="container"
                                    variants={fadeUpVariant}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: false, amount: 0.2 }}
                                >
                                    <div className="containerContent">
                                        <div className="Content-title">
                                            {item.category3}
                                        </div>

                                        <div className="name">{item.three_name1}</div>
                                        <div className='skill-bar'>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.three_level1}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.three_level1}%</div>
                                        </div>


                                        <div className="name">{item.three_name2}</div>
                                        <div className='skill-bar'>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.three_level2}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.three_level2}%</div>
                                        </div>
                                    </div>


                                </motion.div>

                            </div>

                            {/* <div className="Container2"> */}
                            <motion.div
                                className="Container2"
                                variants={fadeUpVariant}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: false, amount: 0.2 }}>
                                <div className="Content-title">
                                    {item.category4}
                                </div>
                                <div className="containerContent2">

                                    <div className="Inner">


                                        <div className="name">{item.four_name1}</div>
                                        <div className='skill-bar'>
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.four_level1}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.four_level1}%</div>
                                        </div>

                                    </div>

                                    <div className="Inner">

                                        <div className="name">{item.four_name2}</div>
                                        <div className="skill-bar">
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.four_level2}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.four_level2}%</div>
                                        </div>
                                    </div>



                                    <div className="Inner">
                                        <div className="name">{item.four_name3}</div>
                                        <div className="skill-bar">
                                            <div className="progress-bar">
                                                <motion.div
                                                    className="progress-fill"
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${item.four_level3}%` }}
                                                    transition={{ duration: 1, ease: "easeInOut" }}
                                                />
                                            </div>
                                            <div className="level">{item.four_level3}%</div>
                                        </div>
                                    </div>



                                </div>

                            </motion.div>
                            {/* </div> */}
                        </div>

                    </div>



                ))}

            </div>
        </div >
    )
}

export default Skill






