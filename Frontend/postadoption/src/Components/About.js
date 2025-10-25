import Navbarss from "./Navbarss";
import { useState, useEffect } from "react";

export default function About() {
  const images = [
    "https://images.indianexpress.com/2019/12/child-adoption-india.jpg",
    "https://blog.ipleaders.in/wp-content/uploads/2020/02/hindu-baby-names-1.jpg",
    "https://www.iapacw.org/content_gallery/adoptionpic.jpg",
    "https://consideringadoption.com/wp-content/uploads/2020/07/Adoption-Process-Adopt-a-Child.jpg"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <>
      <Navbarss />

      <div className="min-h-screen bg-gradient-to-r from-pink-100 via-pink-200 to-pink-300 flex flex-col items-center py-10 px-4">
        <h1 className="text-4xl font-bold text-pink-800 mb-6 text-center drop-shadow-md">
          🌸 About Us
        </h1>

        <p className="max-w-2xl text-center text-gray-700 mb-8 leading-relaxed">
          Our mission is to support children’s well-being and ensure that every child
          grows up in a nurturing, loving environment. We continuously monitor their
          physical, emotional, and educational growth — spreading smiles one child at a time.
        </p>

        {/* 🌈 Image Carousel */}
        <div className="relative w-full max-w-xl h-64 rounded-2xl overflow-hidden shadow-lg border-4 border-pink-400">
          <img
            src={images[currentIndex]}
            alt="Child"
            className="w-full h-full object-cover transition-all duration-700"
          />

          {/* Left Arrow */}
          <button
            onClick={() =>
              setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
            }
            className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-60 p-2 rounded-full hover:bg-opacity-100 transition"
          >
            ◀
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-60 p-2 rounded-full hover:bg-opacity-100 transition"
          >
            ▶
          </button>
        </div>

        {/* Indicator Dots */}
        <div className="flex justify-center mt-4 space-x-2">
          {images.map((_, index) => (
            <span
              key={index}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? "bg-pink-700 scale-110" : "bg-pink-300"
              }`}
            ></span>
          ))}
        </div>

        <p className="text-sm text-gray-600 mt-8 italic">
          💖 Together we can make a difference 💖
        </p>
      </div>
    </>
  );
}
