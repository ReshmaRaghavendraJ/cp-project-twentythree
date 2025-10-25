import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addorphanagestaffs() {
  const [staffname, setStaffName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [pic, setPic] = useState("");
  const [qualification, setQualification] = useState("");
  const [emailid, setEmailid] = useState("");
  const [orphanageslist, setOrphanageslist] = useState([]);
  const [selectedorphanage, setSelectedorphanage] = useState("");
  const [staffslist, setStaffslist] = useState([]);

  useEffect(() => {
    displayallorphanages();
    displayallorphanagesstaff();
  }, []);

  const addorphanagesstaffs = (e) => {
    e.preventDefault();
    if (!selectedorphanage) {
      toast.error("Please select an orphanage");
      return;
    }

    const obj = { staffname, age, gender, pic, emailid, qualification };
    axios
      .post(`http://localhost:8080/addorphanagesstaffs/${selectedorphanage}`, obj)
      .then((res) => {
        toast.success(res.data);
        displayallorphanagesstaff();
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  };

  const clearAll = () => {
    setStaffName("");
    setAge("");
    setGender("");
    setPic("");
    setQualification("");
    setEmailid("");
    setSelectedorphanage("");
  };

  const displayallorphanages = () => {
    axios
      .get("http://localhost:8080/displayallorphanages")
      .then((res) => setOrphanageslist(res.data))
      .catch((err) => toast.error(err.response?.data));
  };

  const displayallorphanagesstaff = () => {
    axios
      .get("http://localhost:8080/displayallorphanagesstaff")
      .then((res) => setStaffslist(res.data))
      .catch((err) => toast.error(err.response?.data));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => setPic(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="px-6 py-4 bg-gradient-to-br from-blue-50 via-white to-blue-100 min-h-screen">
      <div className="container mx-auto max-w-6xl space-y-8">
        <h1 className="text-3xl font-extrabold text-center text-blue-800">
          🏠 Add Orphanages Staffs
        </h1>

        {/* Form Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <form className="items-start">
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

              <label className="block font-semibold mt-4 mb-2 text-gray-700">
                Staff Name
              </label>
              <input
                type="text"
                value={staffname}
                onChange={(e) => setStaffName(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <label className="block font-semibold mt-4 mb-2 text-gray-700">
                Qualification
              </label>
              <input
                type="text"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <label className="block font-semibold mt-4 mb-2 text-gray-700">
                Age
              </label>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <label className="block font-semibold mt-4 mb-2 text-gray-700">
                Gender
              </label>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-1">
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={gender === "Male"}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  Male
                </label>
                <label className="flex items-center gap-1">
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={gender === "Female"}
                    onChange={(e) => setGender(e.target.value)}
                  />
                  Female
                </label>
              </div>

              <label className="block font-semibold mt-4 mb-2 text-gray-700">
                Email
              </label>
              <input
                type="email"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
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
                onChange={handleImage}
                className="w-full border border-gray-300 px-3 py-2 rounded-md bg-white"
              />
              {pic && (
                <img
                  src={pic}
                  alt="Staff Preview"
                  className="mt-2 w-32 h-32 object-cover rounded-md border"
                />
              )}
            </div>

            <div className="md:col-span-2 flex justify-center mt-4">
              <button
                type="submit"
                onClick={addorphanagesstaffs}
                className="px-6 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg shadow-lg transition-transform transform hover:scale-105"
              >
                ➕ Add Staff
              </button>
            </div>
          </form>
        </div>

        {/* Orphanages Staffs Card Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-blue-800 text-center mb-6">
            📋 Orphanages Staffs List
          </h2>

          {staffslist.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {staffslist.map((item) => (
                <div
                  key={item.staffid}
                  className="bg-gradient-to-br from-blue-100 via-white to-blue-50 rounded-2xl shadow-md border border-blue-200 overflow-hidden hover:shadow-xl transition-transform transform hover:scale-105"
                >
                  <div className="p-4 text-center">
                    <div className="flex justify-center mb-3">
                      <img
                        src={item.orphanages1?.logo}
                        alt="Logo"
                        className="w-16 h-16 rounded-full object-cover border-2 border-blue-400"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-blue-800">
                      {item.staffname}
                    </h3>
                      <h5 className="text-sm text-red-600 mt-1 font-bold">
                    {item?.orphanages1?.name}
                    </h5>
                    <p className="text-sm text-gray-600 mt-1">
                      Qualification: {item.qualification}
                    </p>
                    <p className="text-sm text-gray-700 mt-2">
                      Age: {item.age}, Gender: {item.gender}
                    </p>
                    <p className="text-sm text-gray-700 mt-2">
                      Email: {item.emailid}
                    </p>
                    <div className="mt-3">
                      <img
                        src={item.pic}
                        alt="Staff"
                        className="w-full h-40 object-cover rounded-lg border"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-400">No staff added yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
