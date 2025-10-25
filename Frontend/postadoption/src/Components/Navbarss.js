import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

export default function Navbarss()
 {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="flex border-b py-4 px-4 sm:px-10 bg-pink-900 font-sans min-h-[70px] tracking-wide relative z-50">
      <div className="flex flex-wrap items-center gap-4 w-full">
        <h3 className="text-2xl font-semibold text-white">
            Post-Adoption Child Care Monitoring System  
        </h3>

        <div className="lg:!flex lg:flex-auto lg:ml-12 max-lg:hidden">
          <ul className="lg:flex lg:gap-x-8 max-lg:space-y-2">
            <li>
              <Link to="/" className="hover:text-pink-200 text-white block font-bold text-[15px]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/About" className="hover:text-pink-200 text-white block font-bold text-[15px]">
                About
              </Link>
            </li>


            <li>
              <Link to="/Login" className="hover:text-pink-200 text-white block font-bold text-[15px]">
                Login
              </Link>
            </li>
            <li>
              <Link to="/Contact" className="hover:text-pink-200 text-white block font-bold text-[15px]">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
