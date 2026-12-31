import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative z-50 bg-gradient-to-r from-emerald-900 via-emerald-950 to-neutral-950 text-white shadow-xl">
      <div className="flex items-center justify-between flex-wrap px-6 md:px-12 lg:px-16 py-5">
        {/* Logo */}
        <a href="/" className="flex items-center ">
          <span className=" text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Ab
            <span className="text-amber-400">ed</span>
          </span>
        </a>

        {/* Hamburger Button */}
        <div className="block lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center px-3 py-2 border border-amber-400 rounded-lg text-amber-400 hover:bg-emerald-800 transition duration-300"
          >
            <svg
              className="fill-current h-4 w-4"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } w-full flex-grow lg:flex lg:items-center lg:w-auto lg:block`}
        >
          <div className="font-medium text-sm lg:flex-grow lg:text-center">
            <a
              href="/"
              className="block mt-4 lg:inline-block lg:mt-0 text-white hover:text-amber-400 mx-4 transition duration-300"
            >
              Home
            </a>

            <a
              href="/about"
              className="block mt-4 lg:inline-block lg:mt-0 text-white hover:text-amber-400 mx-4 transition duration-300"
            >
              About Us
            </a>

            <a
              href="/quran"
              className="block mt-4 lg:inline-block lg:mt-0 text-white hover:text-amber-400 mx-4 transition duration-300"
            >
              Quran
            </a>

            <a
              href="/contact"
              className="block mt-4 lg:inline-block lg:mt-0 text-white hover:text-amber-400 mx-4 transition duration-300"
            >
              Contact
            </a>
          </div>

          {/* Download Button */}
          <div>
            <a
              href="/ramadan_planner_2026.pdf"
              download="ramadan_planner_2026.pdf"
              className="inline-block text-sm font-bold px-7 py-3 rounded-lg bg-amber-400 text-neutral-950 hover:bg-amber-300 hover:shadow-lg mt-4 lg:mt-0 transition duration-300"
            >
              Download PDF
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
