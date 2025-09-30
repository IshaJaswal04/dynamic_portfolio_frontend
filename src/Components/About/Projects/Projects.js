import {useEffect, useState} from 'react';
import axios from 'axios';
import './Projects.css'
import {Link} from 'react-router-dom'
import Slider from "react-slick";

function Projects(){

    const[Projects, setProjects] = useState([]);

    useEffect(() => {

        const apiBase =process.env.REACT_APP_API_URL;

        axios.get(`${apiBase}/project/`)
        .then(response =>{
            if(Array.isArray(response.data))
                setProjects(response.data)

        })

    }, [])

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slideToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        arrows: true,
        pauseOnHover: false,
    };


    return(

        <div className = "projects-container">
            <h3 className = "project-title">Projects</h3>
        <div className = "projects-slider">
            <Slider {...settings}>
            {Projects.map(item => (
                <div key = {item.id} className = "project-card">
                    <img src = {item.image} alt = {item.title}  className = "project-ss"/>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <div className = "projects-btn">
                    <Link to = {item.github_link} className = "Project-link">
                      <button className = "ProjectButton">Github</button>
                    </Link>
                    <Link to = {item.demo_link} className = "Project-link">
                       <button className = "ProjectButton">Live Demo</button>
                    </Link>
                    </div>
                    
                </div>
            ))}
            </Slider>
        </div>
        </div>
    )

}

export default Projects