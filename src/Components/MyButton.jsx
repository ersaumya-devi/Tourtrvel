import React from 'react'

const MyButton = ({text}) => {
  
  return (
    <>
    <div className=' bg-blue-950 text-xl text-white text-center h-10 items-center rounded-4xl flex cursor-pointer py-5  mt-5'>
      <span className='px-10'>{text}</span>
    </div>
    </>
  )
}

export default MyButton