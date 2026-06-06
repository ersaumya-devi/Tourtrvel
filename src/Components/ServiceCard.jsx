import React from 'react'
import { Link } from 'react-router-dom';
import { CiHeart } from "react-icons/ci";




const ServiceCard = ({icon, heading, para}) => {
  return (
   <>
    <div className='bg-gray-200 shadow-2xl border rounded-md h-50 duration-500 flex flex-col
     justify-center items-center hover:text-white hover:bg-blue-950 '>
      <span>{}</span>
      <h1 className='text-2xl font-bold py-3'>{heading}</h1>
      <p className='px-10 text-justify'>{para}</p>
    </div>
    



    
    
   </>
  )
}

export default ServiceCard