import React from "react";
import { Link } from "react-router-dom";
import logo from "../../public/Images/logo.jpg";

const Navbar = () => {
  return (
    <>
      <div className="outer">
        <div className="flex bg-blue-950 text-white h-18 justify-between items-center md:px-20">
          <img src={logo} alt="" className="h-12 rounded-full " />
          <ul className="flex md:gap-10 gap-8 ">
            <li className="hover:text-red-400 text-xl">
              <Link to="/">Home</Link>
            </li>
            <li className="hover:text-red-400 text-xl">
              <Link to="/about">About</Link>
            </li>
            <li className="hover:text-red-400 text-xl">
              <Link to="/Tour">Tour</Link>
            </li>
            <li className="hover:text-red-400 text-xl">
              <Link to="Hotels">Hotels</Link>
            </li>
            <li className="hover:text-red-400 text-xl">
              <Link to="/contact">Contact</Link>
            </li>
            <li className="hover:text-red-400 text-xl">
              <Link to="/blog">Blog</Link>
            </li>
          </ul>
        </div>
        
      </div>
    </>
  );
};

export default Navbar;
