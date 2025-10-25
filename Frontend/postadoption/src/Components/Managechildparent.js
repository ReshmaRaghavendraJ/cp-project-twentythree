import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Addorphanagestaffs() {
  const [childname, setChildname] = useState("");
  const [adoptedfather, setAdoptedfather] = useState("");
  const [adoptedmother, setAdoptedmother] = useState("");
  const [adopteddate, setAdopteddate] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [photo, setPhoto] = useState("");
  const [fatherphoto, setFatherphoto] = useState("");
  const [motherphoto, setMotherphoto] = useState("");
  const [address, setAddress] = useState("");
  const [emailid, setEmailid] = useState("");
  const [dateofbirth, setDateofbirth] = useState("");
  const [phoneno, setPhoneno] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [childlist, setChildlist] = useState([]);
  const [orphanageid, setOrphanageid] = useState("");

  const orphanstfid = sessionStorage.getItem("orphanstfid");

  useEffect(() => {
    getorphanstaff();
  }, []);

  function getorphanstaff() {
    axios
      .get(`http://localhost:8080/getorphanstaff/${orphanstfid}`)
      .then((res) => {
        const info = res.data;
        const id = info.orphanages1?.orphanageid;
        setOrphanageid(id);
        if (id) {
          getchilddetails(id);
        }
      })
      .catch((err) => toast.error(err.response?.data));
  }

  const addchildparentdetails = (e) => {
    e.preventDefault();
    const obj = {
      childname,
      adoptedfather,
      adoptedmother,
      age,
      gender,
      photo,
      phoneno,
      emailid,
      address,
      dateofbirth,
      adopteddate,
      fatherphoto,
      motherphoto,
      weight,
      height,
    };

    axios
      .post(`http://localhost:8080/addchildparentdetails/${orphanageid}`, obj)
      .then((res) => {
        toast.success(res.data);
        getchilddetails(orphanageid);
        clearAll();
      })
      .catch((err) => toast.error(err.response?.data));
  };

  const clearAll = () => {
    setChildname("");
    setAddress("");
    setAdopteddate("");
    setAdoptedfather("");
    setAdoptedmother("");
    setDateofbirth("");
    setAge("");
    setGender("");
    setMotherphoto("");
    setFatherphoto("");
    setPhoto("");
    setPhoneno("");
    setEmailid("");
    setWeight("");
    setHeight("");
  };

  const getchilddetails = (id) => {
    axios
      .get(`http://localhost:8080/getchilddetails/${id}`)
      .then((res) => setChildlist(res.data))
      .catch((err) => toast.error(err.response?.data));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const handlefImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => setFatherphoto(reader.result);
    reader.readAsDataURL(file);
  };

  const handlemImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => setMotherphoto(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="px-6 py-10 bg-gradient-to-br from-blue-100 via-white to-blue-50 min-h-screen">
      <div className="container mx-auto max-w-6xl space-y-10">
        <h1 className="text-4xl font-extrabold text-center text-blue-800 drop-shadow-md">
          🏠 Adopted Child & Family Information
        </h1>

        {/* Form Section */}
        <div className="bg-white rounded-2xl shadow-2xl p-10 border border-gray-200">
          <form className="grid md:grid-cols-2 gap-6" onSubmit={addchildparentdetails}>
            {/* Left Side */}
            <div className="space-y-4">
              <label className="block text-gray-700 font-semibold">Child Name</label>
              <input
                type="text"
                value={childname}
                onChange={(e) => setChildname(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              <label className="block text-gray-700 font-semibold">Adopted Father Name</label>
              <input
                type="text"
                value={adoptedfather}
                onChange={(e) => setAdoptedfather(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              <label className="block text-gray-700 font-semibold">Adopted Mother Name</label>
              <input
                type="text"
                value={adoptedmother}
                onChange={(e) => setAdoptedmother(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              <label className="block text-gray-700 font-semibold">Adopted Date</label>
              <input
                type="date"
                value={adopteddate}
                onChange={(e) => setAdopteddate(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              <label className="block text-gray-700 font-semibold">Date of Birth</label>
              <input
                type="date"
                value={dateofbirth}
                onChange={(e) => setDateofbirth(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold">Age</label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold">Weight</label>
                  <input
                    type="text"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold">Height</label>
                  <input
                    type="text"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold">Gender</label>
                  <div className="flex items-center gap-3 mt-2">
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
                </div>
              </div>

              <label className="block text-gray-700 font-semibold">Email</label>
              <input
                type="email"
                value={emailid}
                onChange={(e) => setEmailid(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              <label className="block text-gray-700 font-semibold">Phone Number</label>
              <input
                type="text"
                value={phoneno}
                onChange={(e) => setPhoneno(e.target.value)}
                className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />

              <label className="block text-gray-700 font-semibold">Address</label>
              <textarea
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows="3"
                className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              ></textarea>
            </div>

            {/* Right Side – Image Uploads */}
            <div className="space-y-5">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Upload Child Photo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  className="w-full border border-gray-300 px-3 py-2 rounded-md bg-white shadow-sm"
                />
                {photo && (
                  <img
                    src={photo}
                    alt="Child"
                    className="mt-3 w-36 h-36 object-cover rounded-lg border shadow-md mx-auto"
                  />
                )}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Upload Father Photo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlefImage}
                  className="w-full border border-gray-300 px-3 py-2 rounded-md bg-white shadow-sm"
                />
                {fatherphoto && (
                  <img
                    src={fatherphoto}
                    alt="Father"
                    className="mt-3 w-36 h-36 object-cover rounded-lg border shadow-md mx-auto"
                  />
                )}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Upload Mother Photo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlemImage}
                  className="w-full border border-gray-300 px-3 py-2 rounded-md bg-white shadow-sm"
                />
                {motherphoto && (
                  <img
                    src={motherphoto}
                    alt="Mother"
                    className="mt-3 w-36 h-36 object-cover rounded-lg border shadow-md mx-auto"
                  />
                )}
              </div>
            </div>

            <div className="md:col-span-2 flex justify-center mt-6">
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                ➕ Add Child Details
              </button>
            </div>
          </form>
        </div>

        {/* Display Section */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
          <h2 className="text-3xl font-bold text-blue-800 text-center mb-8">
            📋 Adopted Children List
          </h2>

          {childlist.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {childlist.map((item) => (
                <div
                  key={item.childid}
                  className="bg-gradient-to-br from-blue-50 via-white to-blue-100 rounded-2xl shadow-md border border-blue-200 overflow-hidden hover:shadow-xl hover:scale-105 transform transition-all duration-300"
                >
                  <div className="p-5 text-center">
                    <img
                      src={item.photo}
                      alt="Child"
                      className="mx-auto w-24 h-24 rounded-full border-4 border-blue-400 object-cover mb-3"
                    />
                    <h3 className="text-lg font-bold text-blue-800">
                      👨 {item.childname} 👩
                    </h3>
                     <h5 className="text-sm text-red-600 mt-1 font-bold">
                    {item?.orphanages2?.name}
                    </h5><br></br>

                    <p className="text-sm text-gray-600 mt-1">
                      📅 DOB: {item.dateofbirth}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      📅 Adopted Date: {item.adopteddate}
                    </p>
                    <p className="text-sm text-gray-700 mt-2">
                      Age: {item.age}, Gender: {item.gender}
                    </p>
                    <p className="text-sm text-gray-700 mt-2">Weight: {item.weight}</p>
                    <p className="text-sm text-gray-700 mt-2">Height: {item.height}</p>
                    <p className="text-sm text-gray-700 mt-2">✉️ {item.emailid}</p>

                    <div className="flex justify-center gap-6 mt-4">
                      <div className="flex flex-col items-center">
                        <img
                          src={item.fatherphoto}
                          alt="Father"
                          className="w-20 h-20 rounded-full object-cover border shadow-sm"
                        />
                        <p className="text-sm text-red-600 mt-2 font-bold text-center">
                          {item.adoptedfather}
                        </p>
                      </div>

                      <div className="flex flex-col items-center">
                        <img
                          src={item.motherphoto}
                          alt="Mother"
                          className="w-20 h-20 rounded-full object-cover border shadow-sm"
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
      </div>
    </div>
  );
}
