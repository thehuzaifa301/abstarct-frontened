import React from 'react'
import Box from './Servicebox'
const Bigbix = () => {
  return (
    <div className='flex flex-wrap justify-center w-full h-auto bg-black '>
      <Box name="Logo Design"  />
      <Box name="Banner Design" />    
      <Box name="Emotes" />    
      <Box name="Sub badges" />  
      <Box name="Intro" />    
      <Box name="Outro" />    
      <Box name="2D vtuber" />    
      <Box name="3D vtuber" />    
      <Box name="Overlay" />    
      {/* <Box name="screens (Starting soon, BRB, Ending)" />     */}
      <Box name="Comics" />    
    </div>
  )
}

export default Bigbix
