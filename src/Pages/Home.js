import {useEffect, useState} from 'react'
import axios from "axios"
import "./About.css"
import HeroSection from "../Components/Home/HeroSection/HeroSection"
import About from "../Components/Home/About/About"
import Skill from "../Components/Home/Skill/Skill"
import Contact from "../Components/Home/Contact/Contact"
function Home() {

  const [HeroData, setHeroSectionData] = useState([]);
  const [AboutData, setAboutData] = useState([]);
  // const [SkillData, setSkillData] = useState([]);
  const [ContactData, setContactData] = useState([]);
  const [Loading, setLoading] = useState(true);

  useEffect(() => {
    const apiBase = process.env.REACT_APP_API_URL;
    axios.get(`${apiBase}/home/`)
    .then(response => {
      if(Array.isArray(response.data)){
        setHeroSectionData(response.data);
      }
    })

    axios.get(`${apiBase}/about/`)
    .then(response => {
      if(Array.isArray(response.data)){
        setAboutData(response.data);

      }
    })

    // axios.get(`${apiBase}/skill/`)
    // .then(response => {
    //   if(Array.isArray(response.data)){
    //     setSkillData(response.data);
    //   }
    // })

    axios.get(`${apiBase}/contactinfo/`)
    .then(response => {
      if(Array.isArray(response.data)){
        setContactData(response.data);
      }
       
    })

   
    .catch(error =>{
      console.error("Error in loading:" ,error);
    })

    .finally(() => {
      setLoading(false);
    });

  }, [])

  if (Loading) {
    return <p>Loading page...</p>; 
  }





  return (
    <div className = "Home">
      <HeroSection items = {HeroData}/>
      <About items = {AboutData} />
      <Skill />
      <Contact items = {ContactData} />
        
    </div>
  )
}

export default Home