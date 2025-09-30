import { useState } from 'react'
import { Link } from "react-router-dom"
import axios from 'axios';
import {ToastContainer, toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import "./Contact.css"

function Contact({ items }) {
    const [ContactformData, setContactformData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setContactformData({ ...ContactformData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const apiBase = process.env.REACT_APP_API_URL;

        try {
            await axios.post(`${apiBase}/contactform/`, ContactformData);
            toast.success("Message sent successfully!", { position: "top-right" });
            setContactformData({ name: "", email: "", message: "" });
        }

        catch (error) {
            console.error(error);
            toast.error("Error sending message!", { position: "top-right" });
        }
    }
    return (
        <div className="Contact">
            <div className="Contact-list">
                {items.map(item => (
                    <div className="Contact-Content">

                        <div className="Contact-Left">
                            <img src={item.contact_image} alt="contact" className="contactimg" />
                        </div>

                        <div className="Contact-Center">
                            <div className="contact-name">{item.full_name}</div>
                            <div className="contact-email"><div className = "email">Email:&nbsp;</div><div >{item.email}</div></div>
                            <div className="contact-phone"><div className = "phone">Phone:&nbsp;</div><div>{item.phone}</div></div>
                            <div className="contact-links">
                                <div className="link1"><Link to={item.linkedin}><img src={item.linkedin_icon} className="contactimage" /></Link></div>
                                <div className="link2"><Link to={item.github}><img src={item.github_icon} className="contactimage1" /></Link></div>
                            </div>

                        </div>

                        <div className="Contact-Right">
                            <div className="Contact-form">
                                <div className="Contact-title">Contact Form</div>

                                <form onSubmit={handleSubmit} className="form1">
                                    <div className="form-container1">
                                        <div className="Name">
                                            <input
                                                type="text"
                                                name="name"
                                                placeholder="Name"
                                                value={ContactformData.name}
                                                onChange={handleChange}
                                                className="Name"
                                                required
                                            />
                                        </div>

                                        <div className="Email">
                                            <input
                                                type="email"
                                                name="email"
                                                placeholder="Email"
                                                value={ContactformData.email}
                                                onChange={handleChange}
                                                className="Email"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-container2"><textarea
                                        type="text"
                                        name="message"
                                        value={ContactformData.message}
                                        onChange={handleChange}
                                        className="Message"
                                        required
                                    />
                                    </div>

                                    <div className="contact-btn"><button
                                        type="submit" className="formbutton"
                                    >

                                        Send

                                    </button>
                                    </div>
                                </form>

                            </div>

                        </div>

                    </div>
                ))}
            </div>

            <ToastContainer />
        </div>
    )
}

export default Contact