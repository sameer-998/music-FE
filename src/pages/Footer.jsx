import React from 'react'
import { FaInstagramSquare } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
   <div className='bg-dark'>
    <div className='fs-5 text-center text-light'>
<FaInstagramSquare />
<FaWhatsappSquare />
<FaTwitter />

    </div >

    <p className='text-center text-light ' >Music is the tharapy</p>
   </div>
  )
}

export default Footer