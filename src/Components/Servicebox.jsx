import React from 'react'

const Box = ({name,namep}) => {
  return (
    <div className='w-60 h-10 rounded-2xl m-10  bg-blue-400 text-white rounded-t-2xl flex justify-center items-center hover:scale-110 transition-transform duration-300 ease-in-out ' >
      <h1 className='p-2  font-bold'>{name}</h1>
    </div>
  )
}

export default Box
