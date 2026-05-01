import React from "react";
import { FaCartArrowDown } from "react-icons/fa6";
import { FiSearch, FiUser, FiShoppingCart } from "react-icons/fi";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm">
      <div className= "px-6 h-20 flex items-center justify-between">

        {/* ALL IN ONE GENERAL STORE Logo */}
        <div className="flex items-center gap-3 md:ml-10">
          <FaCartArrowDown
            size={42}
            className="text-green-900"
          />

          <h1 className="leading-tight font-bold text-lg">
            ALL IN ONE
            <br />
            <span className="text-orange-600 text-sm">
              GENERAL STORE
            </span>
          </h1>
        </div>


        {/* Nav Links home about productrs etc etcs*/}
        <div className="hidden md:flex items-center gap-12 font-medium text-gray-700 md:ml-44">
          <a className="hover:text-green-800 cursor-pointer">Home</a>
          <a className="hover:text-green-800 cursor-pointer">About</a>
          <a className="hover:text-green-800 cursor-pointer">Products</a>
          <a className="hover:text-green-800 cursor-pointer">Offers</a>
          <a className="hover:text-green-800 cursor-pointer">Blogs</a>
          <a className="hover:text-green-800 cursor-pointer">Contact</a>
        </div>


        {/* Right Side srch user cart */}
        <div className="flex items-center gap-4 md:mr-10">

          {/* Search prodcts */}
          <div className="
            hidden lg:flex
            items-center
            bg-white
            px-4
            h-11
           rounded-sm
            shadow-sm
          ">
            <FiSearch className="text-gray-500" />

            <input
              type="text"
              placeholder="Search products..."
              className="
                ml-2
                outline-none
                bg-transparent
                text-sm
                w-50
              "
            />
          </div>


          {/* Icons */}
          <button className="text-xl hover:text-green-800">
            <FiUser size={26}
            className="cursor-pointer"
            />
          </button>

          <button className="relative text-xl hover:text-green-800">
            <FiShoppingCart size={25}
            className="cursor-pointer"
            />

            <span className="
             absolute
             -top-2
             -right-2
             bg-orange-500
             text-white
             text-xs
             w-5 h-5
             rounded-full
             flex items-center justify-center">
              2
            </span>

          </button>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;