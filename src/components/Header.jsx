import React from 'react'
import { TbTruckDelivery } from "react-icons/tb";
import { AiOutlineInstagram } from "react-icons/ai";
import { FaWhatsapp } from "react-icons/fa6";
import { CiFacebook } from "react-icons/ci";
import { BsTwitterX } from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";
const Header = () => {
  return (
    <div className="bg-green-950 text-white text-sm">


    <div className='flex items-center justify-between bg-green-950 text-white p-2'>
 
        {/* Right Part */}
    <div className='hidden md:flex items-center gap-2 ml-2 md:ml-15'>
     <FaLocationDot size={15}/>
      <p>
        MG Road MP 452001
      </p>
    </div>
        {/* Middle Part */}
        <div className='flex gap-2 items-center ml-20'>
            <TbTruckDelivery size={17} />
            <p>Free delivery on above ₹500</p>
        </div>
     
         {/* {Left part} */}

         <div className='hidden md:flex items-center gap-2 mr-2 md:mr-15'>
            <p>Follow us : </p>
            <AiOutlineInstagram size={17} />
            <FaWhatsapp size={17}/>
            <CiFacebook  size={17}/>
            <BsTwitterX size={15} />
         </div>

    </div>


    </div>
  )
}

export default Header