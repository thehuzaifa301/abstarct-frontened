import React from 'react'
import Reveiwcard from './Reveiwcard.jsx'
import img1 from '../assets/img1.png'
import img2 from '../assets/img2.png'
import img3 from '../assets/img3.png'
import img4 from '../assets/img4.png'
import img5 from '../assets/img5.png'
import img6 from '../assets/img6.png'
const Reveiw = () => {
  return (
    <div className='bg-black w-full h-auto p-10 flex flex-wrap  justify-center' >
    <Reveiwcard img={img1} name=" Ava Mitchell" lines="Amazing Quality and unbeatable prices Highly recommended !"/>
    <Reveiwcard img={img2} name=" julia" lines= "Looks dope 🔥🔥 Your post shows the power of clean, detailed projects...."/>
    <Reveiwcard img={img3} name=" Mia Anderson" lines="“Absolutely love the logo! Clean, modern, and perfectly matched my brand vision. Will definitely hire again.”"/>
    <Reveiwcard img={img4} name=" Sophia Martinez" lines="“Got exactly what I imagined, super expressive emotes. Highly recommended!”"/>
    <Reveiwcard img={img5} name=" Aiden Parker" lines="“Insane quality! The 3D model looks so polished and expressive. Worth every dollar.”"/>
    <Reveiwcard img={img6} name=" Liam Carter" lines="“Delivered multiple creative concepts and refined everything exactly how I wanted. Amazing work!”"/>
    </div>
  )
}

export default Reveiw
