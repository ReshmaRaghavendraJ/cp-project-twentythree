import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addorphanages() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const [photos, setPhotos] = useState("");
  const [logo, setLogo] = useState("");
  const [orphanageslist, setOrphanageslist] = useState([]);

  useEffect(() => {
    displayallorphanages();
  }, []);

  // ✅ Add Orphanages
  const addorphanages = (e) => {
    e.preventDefault();
    const obj = { name, address, phoneno, photos, logo };
    axios
      .post("http://localhost:8080/addorphanages", obj)
      .then((res) => {
        toast.success(res.data);
        displayallorphanages();
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  };

  const clearAll = () => {
    setName("");
    setAddress("");
    setPhoneno("");
    setPhotos("");
    setLogo("");
  };

  // ✅ Display All Orphanages
  const displayallorphanages = () => {
    axios
      .get("http://localhost:8080/displayallorphanages")
      .then((res) => {
        setOrphanageslist(res.data);
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  };

  // ✅ Image Handlers
  const Image = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => setPhotos(reader.result);
    reader.readAsDataURL(file);
  };

  const Logo = (e) => {
    const file1 = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => setLogo(reader.result);
    reader.readAsDataURL(file1);
  };

  return (
    <div className="px-6 py-4 bg-gradient-to-br from-blue-50 via-white to-blue-100 min-h-screen">
      <div className="container mx-auto max-w-6xl space-y-8">
        <h1 className="text-3xl font-extrabold text-center text-blue-800">
          🏠 Add Orphanages
        </h1>

        {/* Form Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <form className="grid md:grid-cols-2 gap-6 items-start">
            <div>
              <label className="block font-semibold mb-2 text-gray-700">
                Orphanage Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <label className="block font-semibold mt-4 mb-2 text-gray-700">
                Orphanage Address
              </label>
              <textarea
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <label className="block font-semibold mt-4 mb-2 text-gray-700">
                Orphanage Phone No.
              </label>
              <input
                type="text"
                value={phoneno}
                onChange={(e) => setPhoneno(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2 text-gray-700">
                Upload Photo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={Image}
                className="w-full border border-gray-300 px-3 py-2 rounded-md bg-white"
              />
              {photos && (
                <img
                  src={photos}
                  alt="Orphanage Preview"
                  className="mt-2 w-32 h-32 object-cover rounded-md border"
                />
              )}

              <label className="block font-semibold mt-4 mb-2 text-gray-700">
                Upload Logo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={Logo}
                className="w-full border border-gray-300 px-3 py-2 rounded-md bg-white"
              />
              {logo && (
                <img
                  src={logo}
                  alt="Logo Preview"
                  className="mt-2 w-24 h-24 object-cover rounded-md border"
                />
              )}
            </div>

            <div className="md:col-span-2 flex justify-center">
              <button
                type="submit"
                onClick={addorphanages}
                className="px-6 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg shadow-lg transition-transform transform hover:scale-105"
              >
                ➕ Add Orphanage
              </button>
            </div>
          </form>
        </div>

        {/* ✅ Card Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-blue-800 text-center mb-6">
            📋 Orphanages List
          </h2>

          {orphanageslist.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {orphanageslist.map((item, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-100 via-white to-blue-50 rounded-2xl shadow-md border border-blue-200 overflow-hidden hover:shadow-xl transition-transform transform hover:scale-105"
                >
                  <div className="p-4 text-center">
                    <div className="flex justify-center mb-3">
                      <img
                        src={item.logo}
                        alt="Logo"
                        className="w-16 h-16 rounded-full object-cover border-2 border-blue-400"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-blue-800">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      📞 {item.phoneno}
                    </p>
                    <p className="text-sm text-gray-700 mt-2 italic">
                      {item.address}
                    </p>

                    <div className="mt-3">
                      <img
                        src={item.photos}
                        alt="Orphanage"
                        className="w-full h-40 object-cover rounded-lg border"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-400">
              No orphanages added yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
