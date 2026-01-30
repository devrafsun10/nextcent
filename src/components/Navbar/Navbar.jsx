import React, { useState } from "react";
import logo from "../../assets/logo.png";
import { FaBars } from "react-icons/fa";
import { ImCross } from "react-icons/im";

const Navbar = () => {

  const [show, setShow] = useState(false);

  const handleClick = () => {
    setShow(!show);
  }

  return (
    <div className="py-7.5 bg-[#F5F7FA]">
      <div className=" hidden container md:flex md:justify-between md:items-center">
        <div>
          <img src={logo} alt="Logo" />
        </div>

        <div>
          <ul className="flex gap-10 items-center font-primary cursor-pointer font-normal text-[16px] text-[#18191F]">
            <li className="hover:font-medium">Home</li>
            <li className="hover:font-medium">Service</li>
            <li className="hover:font-medium">Feature</li>
            <li className="hover:font-medium">Product</li>
            <li className="hover:font-medium">Testimonial</li>
            <li className="hover:font-medium">FAQ</li>
          </ul>
        </div>

        <div className="flex justify-between items-center">
          <button className="px-5 py-2.5 text-[#4CAF4F] font-primary font-medium text-[14px] hover:text-white bg-[#F5F7FA] hover:bg-[#4CAF4F] transition-colors duration-300 rounded-[10px] cursor-pointer">
            Login
          </button>
          <button className="px-5 py-2.5 text-[#4CAF4F] font-primary font-medium text-[14px] hover:text-white bg-[#F5F7FA] hover:bg-[#4CAF4F] transition-colors duration-300 rounded-[10px] cursor-pointer">
            Sign Up
          </button>
        </div>
      </div>

      <div className=" md:hidden container flex justify-between items-center pr-2 pl-2">
        <div>
          <img src={logo} alt="Logo" />
        </div>

        {show ? (
          <div className=" absolute top-18 left-0 p-5 w-full z-10 bg-[#F5F7FA] ">
            <ul className="items-center font-primary cursor-pointer font-normal text-[16px] text-[#18191F] text-center  mb-5">
              <li className="hover:font-medium py-2">Home</li>
              <li className="hover:font-medium py-2">Service</li>
              <li className="hover:font-medium py-2">Feature</li>
              <li className="hover:font-medium py-2">Product</li>
              <li className="hover:font-medium py-2">Testimonial</li>
              <li className="hover:font-medium py-2">FAQ</li>
            </ul>

             <div className='flex items-center justify-center'>
                <button className='px-[20px] py-[10px] text-[#4CAF4F] font-primary font-medium text-[14px] hover:text-white bg-[#F5F7FA] hover:bg-[#4CAF4F] transition-colors duration-300 rounded-[10px] cursor-pointer'>Login</button>
                <button className='px-[20px] py-[10px] text-[#4CAF4F] font-primary font-medium text-[14px] hover:text-white bg-[#F5F7FA] hover:bg-[#4CAF4F] transition-colors duration-300 rounded-[10px] cursor-pointer'>Sign Up</button>
            </div>
          </div>
        ) : (
          ""
        )}

        {
            show ?
            <ImCross onClick={handleClick} className="cursor-pointer" />
            :
            <FaBars onClick={handleClick} className="cursor-pointer"/>
        }

       
      </div>
    </div>
  );
};

export default Navbar;
