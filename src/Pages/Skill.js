import React from 'react'
import SkillHero from '../Components/Skill/SkillHero/SkillHero'
import Skill from '../Components/Home/Skill/Skill'
import CTA from '../Components/About/CTA/CTA'
import SoftSkill from '../Components/Skill/SoftSkill/SoftSkill'


function SkillPage() {
  return (
    <div>
      <SkillHero/>
      <Skill/>
      <SoftSkill/>
      <CTA/>
    </div>
  )
}

export default SkillPage