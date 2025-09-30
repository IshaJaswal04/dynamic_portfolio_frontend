import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion'
import "./ContactDetails.css"

function ContactDetails() {

    const [details, setdetails] = useState([]);

    useEffect(() => {
        const apiBase = process.env.REACT_APP_API_URL;

        axios.get(`${apiBase}/contactdetails/`)
            .then(response => {
                if (Array.isArray(response.data))
                    setdetails(response.data)
            })
    }, [])

    const detailVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1, y: 0,
            transition: { duration: 1, ease: "easeOut",}
        }
    }

    return (
        <div className="ContactDetails">
            {details.map(item => (
                <div key={item.id} className="ContactDetails-Content" >

                    <div className="contactContainer">
                        <motion.div
                            className="detail"
                            variants={detailVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.2 }}>
                            <h3>Phone:</h3>
                            <p>{item.phone}</p>
                        </motion.div>

                        <div className="divider"></div>

                        <motion.div
                            className="detail"
                            variants={detailVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.2 }}>
                            <h3>Email:</h3>
                            <p>{item.email}</p>
                        </motion.div>

                        <div className="divider"></div>

                        <motion.div
                            className="detail"
                            variants={detailVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false, amount: 0.2 }}>
                            <h3>Location:</h3>
                            <p>{item.location}</p>
                        </motion.div>


                    </div>

                </div>
            ))}
        </div>
    )

}

export default ContactDetails