import React from 'react'
import front from '../assets/front.jpeg'
import logo from '../assets/logo.png'
import NewButton from './Button'
const Newlanding = () => {
  return (
    <div className='w-full h-auto  flex flex-wrap items-center justify-between my-2  bg-gradient-to-b via-blue-400 ' >
           <div className='my-1 animate__animated animate__fadeInLeft   bg-blue-400  border- flex items-center   rounded-r-full   w-[200px] max-[768px]:w-[200px] sm:w-[250px] md:w-[300px] lg:w-[400px]     h-[300px] max-[768px]:h-[300px] sm:h-[300px] md:h-[600px] lg:h-[700px] bg-red-600"  '><h1 className='animate__animated animate__fadeInLeft  font-bold text-white text-2xl p-2'>WELCOME TO ! <br />ABSTRACT DEXIGN <br/>  </h1></div>
           <div className=' animate__animated animate__fadeInRight   m-5  align-middle border border-b-20 border-blue-400 bg-black  p-5 rounded-l-3xl  w-[300px] max-[768px]:w-[300px] sm:w-[350px] md:w-[400px] lg:w-[600px] h-[200px] max-[768px]:h-[400px] sm:h-[500px] md:h-[500px] lg:h-[600px]   ' ><div className='m-3'><img src={logo}  className='border-4 border-blue-400  rounded-3xl' width="300px" height="300px" alt="" /><br /> <NewButton  name='DESIGN YOUR DREAM' /> </div></div>
    </div>
  )
}

export default Newlanding

