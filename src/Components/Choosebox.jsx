import React from 'react'

const Choosebox = ({name,namep}) => {
  return (
    <div className='w-60 h-60 rounded-2xl m-10 bg-white  hover:scale-110 transition-transform duration-300 ease-in-out ' >
      <h1 className='p-2 w-60 bg-blue-400 text-white  font-bold'>{name}</h1>
      <p className='text-gray-500 p-2'>{namep}</p>
    </div>
  )
}

export default Choosebox
