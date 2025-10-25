import Navbarss from "./Navbarss";

export default function Contact() {
  return (
    <>
      <Navbarss />

      <div className="bg-gradient-to-r from-pink-100 via-pink-200 to-pink-300 min-h-screen flex flex-col items-center py-12 px-4">
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-pink-800 mb-4 drop-shadow-md text-center">
          🌷 Contact Us
        </h1>
        <p className="text-gray-700 text-center max-w-2xl mb-10 leading-relaxed">
          We'd love to hear from you! Whether you have questions, feedback, or simply want to connect —
          our team is here to help. Reach out to us through any of the following ways.
        </p>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl w-full px-6">
          
          {/* 📞 Phone Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl hover:scale-105 transition duration-300 border-t-4 border-pink-600">
            <img
              src="https://cdn-icons-png.flaticon.com/512/597/597177.png"
              alt="Phone Icon"
              className="w-16 h-16 mx-auto mb-4"
            />
            <h2 className="text-xl font-bold text-pink-700 mb-2">Call Us</h2>
            <p className="text-gray-700 font-medium">+91 98765 43210</p>
            <p className="text-gray-700 font-medium">+91 91234 56789</p>
          </div>

          {/* 📧 Email Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl hover:scale-105 transition duration-300 border-t-4 border-pink-600">
            <img
              src="https://cdn-icons-png.flaticon.com/512/646/646094.png"
              alt="Email Icon"
              className="w-16 h-16 mx-auto mb-4"
            />
            <h2 className="text-xl font-bold text-pink-700 mb-2">Email Us</h2>
            <p className="text-gray-700 font-medium">care@childportal.org</p>
            <p className="text-gray-700 font-medium">support@childportal.org</p>
          </div>

          {/* 📍 Address Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl hover:scale-105 transition duration-300 border-t-4 border-pink-600">
            <img
              src="https://cdn-icons-png.flaticon.com/512/854/854878.png"
              alt="Location Icon"
              className="w-16 h-16 mx-auto mb-4"
            />
            <h2 className="text-xl font-bold text-pink-700 mb-2">Visit Us</h2>
            <p className="text-gray-700 font-medium">
              2nd Floor, Hope Building, MG Road,
            </p>
            <p className="text-gray-700 font-medium">Bengaluru, Karnataka - 560001</p>
          </div>
        </div>

        {/* 🌍 Map Section (Optional) */}
        <div className="mt-12 w-full max-w-4xl rounded-2xl overflow-hidden shadow-lg border-4 border-pink-400">
          <iframe
            title="location-map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.7958493046675!2d77.59456241482143!3d12.971598990857481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670a6a1b6b3%3A0x86df1c40280d81e7!2sMG%20Road%2C%20Bengaluru!5e0!3m2!1sen!2sin!4v1671234567890!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        {/* Footer Note */}
        <p className="text-gray-600 text-sm mt-8 italic">
          💖 Together, we make every child’s world brighter 💖
        </p>
      </div>
    </>
  );
}
