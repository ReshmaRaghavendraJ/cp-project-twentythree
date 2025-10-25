import { Link } from "react-router-dom";
import Navbarss from "./Navbarss";

export default function Home() {
  return (
    <>
      <Navbarss />

      <div className="bg-gradient-to-r from-pink-100 via-pink-200 to-pink-300 min-h-screen flex flex-col items-center justify-center text-center px-4">
        {/* Hero Section */}
        <div className="max-w-3xl">
          <h1 className="text-5xl font-extrabold text-pink-800 mb-4 drop-shadow-md animate-fade-in">
            Welcome to <span className="text-pink-600">Child Care Portal</span>
          </h1>
          <p className="text-gray-700 text-lg mb-6 leading-relaxed">
            Empowering orphanage staff to monitor and nurture every child’s growth,
            ensuring they thrive in loving homes after adoption.
          </p>

          {/* Button */}
          <Link to="/Login"
            className="bg-pink-600 text-white px-8 py-3 rounded-full shadow-lg hover:bg-pink-700 hover:scale-105 transform transition duration-300"
          >
            Get Started
          </Link>
        </div>

        {/* Image Section */}
        <div className="mt-10">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Child Care Illustration"
            className="w-64 h-64 object-contain drop-shadow-lg animate-bounce-slow"
          />
        </div>

        {/* Footer Tagline */}
        <p className="text-sm text-gray-600 mt-8">
          💖 Caring for every child with love and compassion 💖
        </p>
      </div>
    </>
  );
}
