import React from 'react'

const Upload = () => {
  return (
    <div className='w-full h-auto flex flex-col justify-center items-center bg-blue-400 p-5'>
      <form action="https://abstarct-backened.vercel.app/api/upload" method="POST" encType='multipart/form-data' >
        <input type="file" name="pic" required />
        <input type="text" name="description" placeholder="Description"  required/>
        <button type="submit">Upload</button>
      </form>
    </div>
  )
}

export default Upload
