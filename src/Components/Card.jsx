import React from 'react'
import { Link } from 'react-router-dom';
import { CiHeart } from "react-icons/ci";




const Card = ({icon, heading, para}) => {
  return (
   <>
    <div className='bg-gray-200 shadow-2xl py-10 w-76 flex flex-col ml-5 mt-10 rounded justify-center items-center hover:text-white hover:bg-red-400'>
      <span>{icon}</span>
      <h1 className='text-2xl font-bold py-3'>{heading}</h1>
      <p className='px-10 text-center'>{para}</p>
    </div>
    



    
    
   </>
  )
}

export default Card