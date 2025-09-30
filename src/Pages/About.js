import {useState,useEffect} from 'react'
import axios from 'axios';
import './About.css'
import AboutHero from '../Components/About/AboutHero/AboutHero'
import Experience from '../Components/About/Experience/Experience'
import Projects from "../Components/About/Projects/Projects"
import CTA from "../Components/About/CTA/CTA"


function About() {

  const [aboutHero, setAboutHero] = useState([]);
  const [Loading, setLoading] = useState(true);

  useEffect(() => {
    const apiBase = process.env.REACT_APP_API_URL;
    axios.get(`${apiBase}/abouthero/`)
    .then(response => {

      if(Array.isArray(response.data)){
        setAboutHero(response.data);
      }
    })

    .catch(error => {
      console.error("Erroe in loading:",error);
    })

    .finally(() => {
      setLoading(false);
    });
  }, [])

  if (Loading) {
    return <p>Loading Page...........</p>
  }


return (
    <div className = "AboutPage">
      <AboutHero items = {aboutHero}/>
      <Experience/>
      <Projects/>
      <CTA/>
    </div>
  )
}

export default About