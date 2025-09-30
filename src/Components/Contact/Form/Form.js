import { useState, useEffect } from 'react'
import axios from 'axios';
import "./Form.css"

function Contact() {

    const [formdetail, setformDetail] = useState([]);
    const [formData, setformData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setformData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const apiBase = process.env.REACT_APP_API_URL;

        try {
            await axios.post(`${apiBase}/contactform/`, formData);
            alert("Message sent Successfully");
            setformData({ name: "", email: "", message: "" });
        }

        catch (error) {
            console.error(error);
            alert("Error sending message.");
        }
    }

    useEffect(() => {

        const apiBase = process.env.REACT_APP_API_URL;

        axios.get(`${apiBase}/formdetail/`)
            .then(response => {
                if (Array.isArray(response.data))
                    setformDetail(response.data)
            })



    }, [])

    return (

        <div className="form">

            <div className="containerform">

                <div className="form-container">
                    <div className="form-title">Contact Form</div>

                    <form onSubmit={handleSubmit} className="form-box">
                        <div className="input-group">
                            {/* <div className="form-Name"> */}
                            <input
                                type="text"
                                name="name"
                                placeholder="Name"
                                value={formData.name}
                                onChange={handleChange}
                                // className="form-Name"
                                required
                            />
                            {/* </div> */}
                        </div>

                        <div className="input-group">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                // className="form-Email"
                                required
                            />
                        </div>


                        <div className="input-group"><textarea
                            type="text"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            // className="form-Message"
                            required
                        />
                        </div>

                        <div><button
                            type="submit"
                            className="form-btn">

                            Send

                        </button>
                        </div>
                    </form>

                </div>


                {formdetail.map(item => (
                    <div key={item.id} className="about-snippet">
                        <h3>{item.h3}</h3>
                        <p>{item.p}</p>

                    </div>
                ))}



            </div>
        </div>


    )
}

export default Contact