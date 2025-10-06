import React, { useState} from "react";
import { useNavigate } from "react-router-dom";


const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate=useNavigate()

 
  return (
    <>
      <div className="h-20 w-full border-b-2 flex items-center justify-between px-4">
        <div className="text-2xl font-heading font-medium">
          TypeBolt
        </div>
        <div className="hidden md:flex items-center space-x-6 text-[18px]">
          <a
            href="/"
            className="hover:underline transition-colors duration-300 ease-in-out"
          >
            Home
          </a>
          <a
            href="/about"
            className="hover:underline transition-colors duration-300 ease-in-out"
          >
            About
          </a>
          
        </div>
        <button
          className="md:hidden text-3xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center space-y-4 py-4 bg-gray-100 border-t">
          <a
            href="#"
            className="hover:underline transition-colors duration-300 ease-in-out"
          >
            Home
          </a>
          <a
            href="#"
            className="hover:underline transition-colors duration-300 ease-in-out"
          >
            About
          </a>
          
        </div>
      )}
    </>
  );
};

export default Header;
