import React from 'react'

const Reveiwcard = ({lines,img,name}) => {
  return (
    <div className='sm:w-80 sm:h-60 xl:w-80 xl:h-50 border-2 rounded-2xl p-5 bg-transparent border-white m-2 text-white'>
     <p className='my-1'>⭐⭐⭐⭐</p>
     <p className='my-2'>{lines}</p>
     {/* this paragrph will set in it parent  bottom */}
      <p className=''>
      <img className='border rounded-2xl inline p-1' src={img} width={50} height={50} />
        {name}
        </p>
    </div>
  )
}

export default Reveiwcard
