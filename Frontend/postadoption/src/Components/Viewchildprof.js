import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewchildprof() {
  const [orphanageslist, setOrphanageslist] = useState([]);
  const [selectedorphanage, setSelectedorphanage] = useState("");
  const [childlist, setChildlist] = useState([]);
  const [hideform, setHideform] = useState(false);

  useEffect(() => {
    displayallorphanages();
  }, []);

  useEffect(() => {
    if (selectedorphanage) {
      getchilddetails();
    }
  }, [selectedorphanage]);

  const displayallorphanages = () => {
    axios
      .get("http://localhost:8080/displayallorphanages")
      .then((res) => {
        setOrphanageslist(res.data);
        setHideform(false);
      })
      .catch((err) => toast.error(err.response?.data));
  };

  const getchilddetails = () => {
    axios
      .get(`http://localhost:8080/getchilddetails/${selectedorphanage}`)
      .then((res) => {
        setChildlist(res.data);
        setHideform(true);
      })
      .catch((err) => toast.error(err.response?.data));
  };

  return (
    <div className="container mx-auto max-w-6xl space-y-8 py-8">
      <h1 className="text-3xl font-extrabold text-center text-blue-800">
        🏠 View Orphanages
      </h1>

      {/* Orphanage Selector */}
      <div>
        <label className="block font-semibold mt-4 mb-2 text-gray-700">
          Select Orphanage
        </label>
        <select
          value={selectedorphanage}
          onChange={(e) => setSelectedorphanage(e.target.value)}
          className="w-full border border-blue-400 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="">-- Select Orphanage --</option>
          {orphanageslist.map((item) => (
            <option key={item.orphanageid} value={item.orphanageid}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      {/* Child Cards */}
      {hideform && (
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-pink-800 text-center mb-6">
            📋 Child & Parents Details
          </h2>

          {childlist.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {childlist.map((item) => (
                <div
                  key={item.childid}
                  className="bg-gradient-to-br from-pink-50 via-white to-pink-100 rounded-3xl shadow-lg border border-blue-200 overflow-hidden hover:shadow-2xl hover:scale-105 transform transition-all duration-300"
                >
                  <div className="p-6 text-center">
                    {/* Child Photo */}
                    <img
                      src={item.photo}
                      alt="Child"
                      className="mx-auto w-28 h-28 rounded-full border-4 border-pink-600 object-cover mb-4 shadow-md"
                    />
                    <h3 className="text-xl font-bold text-pink-800 mb-2">
                      {item.childname}
                    </h3>
                
                      <h5 className="text-sm text-red-600 mt-1 font-bold">
                    {item?.orphanages2?.name}
                    </h5><br></br>

                    {/* Child Details */}
                    <div className="text-sm text-gray-700 space-y-1 mb-3">
                      <p>
                        📅 DOB: <span className="font-medium">{item.dateofbirth}</span>
                      </p>
                      <p>
                        📅 Adopted Date: <span className="font-medium">{item.adopteddate}</span>
                      </p>
                      <p>
                        Age: <span className="font-medium">{item.age}</span>, Gender:{" "}
                        <span className="font-medium">{item.gender}</span>
                      </p>

                        <p>
                        Weight: <span className="font-medium">{item.weight}</span>, Height:
                        <span className="font-medium">{item.height}</span>
                      </p>

                      <p>
                        ✉️ <span className="font-medium">{item.emailid}</span>
                      </p>
                    </div>

                    {/* Parent Photos */}
                    <div className="flex justify-center gap-6 mt-4">
                      {/* Father */}
                      <div className="flex flex-col items-center">
                        <img
                          src={item.fatherphoto}
                          alt="Father"
                          className="w-24 h-24 rounded-full object-cover border-2 border-red-900 shadow-lg"
                        />
                        <p className="text-sm text-red-600 mt-2 font-bold text-center">
                          {item.adoptedfather}
                        </p>
                      </div>

                      {/* Mother */}
                      <div className="flex flex-col items-center">
                        <img
                          src={item.motherphoto}
                          alt="Mother"
                          className="w-24 h-24 rounded-full object-cover border-2 border-red-900 shadow-lg"
                        />
                        <p className="text-sm text-red-600 mt-2 font-bold text-center">
                          {item.adoptedmother}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 text-lg font-medium mt-6">
              No adopted child details found yet.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
