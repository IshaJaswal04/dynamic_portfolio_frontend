import React from 'react'
import ContactHero from "../Components/Contact/ContactHero/Contacthero"
import Form from "../Components/Contact/Form/Form"
import ContactDetails from "../Components/Contact/ContactDetails/ContactDetails"

function Contact() {
  return (
    <div>
      <ContactHero/>
      <Form/>
      <ContactDetails/>
    </div>
  )
}

export default Contact