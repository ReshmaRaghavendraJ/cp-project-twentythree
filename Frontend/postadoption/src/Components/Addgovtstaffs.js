import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addgovtstaffs()
 {
  const [govtstaffname, setGovtstaffName] = useState("");
  const [age, setAge] = useState("");
  const[address,setAddress]=useState('');
  const[departmentname,setDepartmentname]=useState('');
  const [gender, setGender] = useState("");
  const [pic, setPic] = useState("");
  const [emailid, setEmailid] = useState("");
  const[phoneno,setPhoneno]=useState('');
  const [staffslist, setStaffslist] = useState([]);


  useEffect(()=>{
    displayallgovtstaffs();
  },[])


  const addgovtstaffs = (e) => {
    e.preventDefault();
    const obj = { govtstaffname, age, gender, pic, emailid,phoneno,departmentname,address };
    axios
      .post("http://localhost:8080/addgovtstaffs", obj)
      .then((res) => {
        toast.success(res.data);
        displayallgovtstaffs();
        clearAll();
      })
      .catch((err) => {
        toast.error(err.response?.data);
      });
  };

  const clearAll = () => {
    setGovtstaffName("");
    setAge("");
    setGender("");
    setPic("");
    setEmailid("");
    setAddress("");
    setDepartmentname("");
  };


  const displayallgovtstaffs = () => {
    axios
      .get("http://localhost:8080/displayallgovtstaffs")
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
          🏠 Add Government Staffs
        </h1>

        {/* Form Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
          <form className="items-start">
            <div>
              <label className="block font-semibold mt-4 mb-2 text-gray-700">
                Government Staff Name
              </label>
              <input
                type="text"
                value={govtstaffname}
                onChange={(e) => setGovtstaffName(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

                <label className="block font-semibold mt-4 mb-2 text-gray-700">
                Department
              </label>
              <input
                type="text"
                value={departmentname}
                onChange={(e) => setDepartmentname(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <label className="block font-semibold mt-4 mb-2 text-gray-700">
                Address
              </label>
              <textarea
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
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
                onClick={addgovtstaffs}
                className="px-6 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-lg shadow-lg transition-transform transform hover:scale-105"
              >
                ➕ Add Govt Staff
              </button>
            </div>
          </form>
        </div>

        {/* Government Staffs Card Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-blue-800 text-center mb-6">
            📋 Government Staffs List
          </h2>

          {staffslist.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {staffslist.map((item) => (
                <div
                  key={item.govtstaffid}
                  className="bg-gradient-to-br from-blue-100 via-white to-blue-50 rounded-2xl shadow-md border border-blue-200 overflow-hidden hover:shadow-xl transition-transform transform hover:scale-105"
                >
                  <div className="p-4 text-center">
                    <div className="flex justify-center mb-3">
                      <img
                        src={item.pic}
                        alt="pic"
                        className="w-24 h-24 rounded-full object-cover border-2 border-blue-400"
                      />
                    </div>
                    <h3 className="text-lg font-bold text-blue-800">
                      {item.govtstaffname}
                    </h3>
                      <h5 className="text-sm text-red-600 mt-1 font-bold">
                    {item?.departmentname}
                    </h5>
                    <p className="text-sm text-gray-600 mt-1">
                       {item.address}
                    </p>
                    <p className="text-sm text-gray-700 mt-2">
                      Age: {item.age}, Gender: {item.gender}
                    </p>
                     <p className="text-sm text-gray-700 mt-2">
                   Gender: {item.gender}
                    </p>
                     <p className="text-sm text-gray-700 mt-2">
                   Phoneno: {item.phoneno}
                    </p>
                    <p className="text-sm text-gray-700 mt-2">
                      Email: {item.emailid}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-400">No Govt staff added yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
