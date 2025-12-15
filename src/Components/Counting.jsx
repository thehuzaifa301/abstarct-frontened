import React from 'react'
import CountUp from '../CountUp/CountUp' // Import the CountUp component
import anchor from '../assets/anchor.png'; // Import the anchor image
import needle from '../assets/thread.png'; // Import the needle image
import emotes from '../assets/emotes.png'; // Import the emotes image
const User = () => {
  return (
    <>
    <div  className='w-100% bg-blue-400 text-white font-stretch-100% p-3 h-auto my-3 flex flex-wrap justify-around' > 
        <div className='w-40  text-center text-3xl' ><i style={{color:"black",fontSize:60}} class="fa-solid fa-users"></i><p className='text-2xl' >Inspired <br/> cleints</p><CountUp/><sup>+</sup></div>
        <div className='w-40  text-center text-3xl' ><img src={emotes} alt="" style={{margin:"auto"}} width={60}/><p className='text-2xl p-0.5' >logo designs</p><CountUp/><sup>+</sup></div>
        <div className='w-40  text-center text-3xl'><img src={anchor} alt="" style={{margin:"auto"}} width={60}/><p className='text-2xl' >Vectors</p><CountUp/><sup>+</sup></div>
        {/* <div className='w-40  text-center text-3xl'><img src={cap} style={{margin:"auto"}} width={70}alt="" /><p className='text-2xl' >caps & jacketback</p><CountUp/><sup>+</sup></div> */}
    
    </div>
    </>
  )
}

export default User
