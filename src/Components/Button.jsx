import React from 'react'

const NewButton = ({name}) => {
  return (
    
      <button className="px-6 py-1  m-1 rounded-full font-semibold text-white  w-auto
  bg-blue-400
shadow-[0_8px_0_#000000] hover:shadow-[0_10px_0_#]
active:translate-y-3 active:shadow-[0_15px_0_#000000]
transition-transform">{name}</button>
    
  )
}

export default NewButton
