import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Submitreport() {
  const [orphanageslist, setOrphanageslist] = useState([]);
  const [selectedorphanage, setSelectedorphanage] = useState("");
  const [childlist, setChildlist] = useState([]);
  const [hideform, setHideform] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedChild, setSelectedChild] = useState(null);

  const gvtstafid=sessionStorage.getItem('gvtstafid');

  // Form states
  const [schoolname, setSchoolname] = useState('');
  const [classname, setClassname] = useState('');
  const [schoolperformance, setSchoolperformance] = useState('');
  const [lastvisitdate, setLastvisitdate] = useState('');
  const [medicalissue, setMedicalissue] = useState('');
  const [description, setDescription] = useState('');
  const [healthstatus, setHealthstatus] = useState('');
  const [childcarestatus, setChildcarestatus] = useState('');
  const [emotionalstatus, setEmotionalstatus] = useState('');
  const [physicalcondition, setPhysicalcondition] = useState('');
  const[latestpic,setLatestpic]=useState('');
  const[weight,setWeight]=useState('');
  const[height,setHeight]=useState('');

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

  const openModal = (child) => {
    setSelectedChild(child);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedChild(null);

    // Reset form
    setSchoolname('');
    setClassname('');
    setSchoolperformance('');
    setLastvisitdate('');
    setMedicalissue('');
    setDescription('');
    setHealthstatus('');
    setChildcarestatus('');
    setEmotionalstatus('');
    setPhysicalcondition('');
    setLatestpic("");
    setWeight("");
    setHeight("");
  };

  const submitReport = () => {
    const reportData = {
      childId: selectedChild.childid,
      orphanageid: selectedChild.orphanages2.orphanageid,
      schoolname,
      classname,
      schoolperformance,
      lastvisitdate,
      medicalissue,
      description,
      healthstatus,
      childcarestatus,
      emotionalstatus,
      physicalcondition,
      latestpic,
      weight,
      height,
    };

    axios.post(`http://localhost:8080/addreport/${selectedChild.childid}/${gvtstafid}/${selectedChild.orphanages2.orphanageid}`, reportData)
      .then((res) => {
        toast.success(res.data);
        closeModal();
      })
      .catch((err) => toast.error(err.response?.data ));
  };

    const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => setLatestpic(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <div className="container mx-auto max-w-6xl space-y-8 py-8">
      <h1 className="text-3xl font-extrabold text-center text-pink-700 drop-shadow-md">
        🏠 Submit Reports - Orphanages
      </h1>

      <div>
        <label className="block font-semibold mt-4 mb-2 text-gray-700">
          Select Orphanage
        </label>
        <select
          value={selectedorphanage}
          onChange={(e) => setSelectedorphanage(e.target.value)}
          className="w-full border border-pink-400 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-600"
        >
          <option value="">-- Select Orphanage --</option>
          {orphanageslist.map((item) => (
            <option key={item.orphanageid} value={item.orphanageid}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      {hideform && (
        <div className="bg-gradient-to-r from-pink-50 via-white to-pink-50 rounded-2xl shadow-lg p-6 border border-pink-200 mt-6">
          <h2 className="text-2xl font-bold text-pink-700 text-center mb-6 drop-shadow-sm">
            📋 Child & Parents Details
          </h2>

          {childlist.length > 0 ? (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {childlist.map((item) => (
                <div key={item.childid} className="bg-white rounded-3xl shadow-md border border-pink-200 overflow-hidden hover:shadow-2xl hover:scale-105 transform transition-all duration-300">
                  <div className="p-6 text-center">
                    <img src={item.photo} alt="Child" className="mx-auto w-28 h-28 rounded-full border-4 border-pink-600 object-cover mb-3 shadow-lg" />
                    <h3 className="text-xl font-bold text-pink-700 mb-2">{item.childname}</h3>
                    <div className="flex justify-center gap-6 mt-4">
                      <button
                        onClick={() => openModal(item)}
                        className="mt-1 rounded-md bg-green-800 py-2 px-4 text-white text-sm shadow-md hover:shadow-lg hover:bg-slate-700 transition-all"
                      >
                        Add Report
                      </button>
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

      {showModal && selectedChild && (
        <div className="fixed inset-0 z-50 grid h-screen w-screen place-items-center bg-gray-100 bg-opacity-60 backdrop-blur-sm">
          <div className="relative m-4 p-6 w-2/5 min-w-[40%] max-w-[40%] rounded-lg bg-white shadow-lg">
            <div className="flex items-center pb-4 text-xl font-medium text-slate-800">
              <img src={selectedChild.photo} width="30px" alt="photo" className="mr-2"/>
              <span className="text-red-500">{selectedChild.childname}</span>
            </div>

            <form className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <label className="block text-gray-700 font-semibold">School Name</label>
                <input type="text" value={schoolname} onChange={(e)=>setSchoolname(e.target.value)} className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />

                <label className="block text-gray-700 font-semibold">Class</label>
                <input type="text" value={classname} onChange={(e)=>setClassname(e.target.value)} className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                
                   <label className="block text-gray-700 font-semibold">Weight</label>
                <input type="text" value={weight} onChange={(e)=>setWeight(e.target.value)} className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />

                 <label className="block text-gray-700 font-semibold">Height</label>
                <input type="text" value={height} onChange={(e)=>setHeight(e.target.value)} className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />


                 
              <div>
              <label className="block font-semibold mb-2 text-gray-700">
                Upload Latest Photo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImage}
                className="w-full border border-gray-300 px-3 py-2 rounded-md bg-white"
              />
              {latestpic && (
                <img
                  src={latestpic}
                  alt="child Preview"
                  className="mt-2 w-32 h-32 object-cover rounded-md border"
                />
              )}
            </div>


                <label className="block text-gray-700 font-semibold">School Performance</label>
                <div className="flex items-center gap-3 mt-2">
                  {["Excellent","Good","Bad"].map(status => (
                    <label key={status} className="flex items-center gap-1">
                      <input type="radio" name="schoolperformance" value={status} checked={schoolperformance===status} onChange={(e)=>setSchoolperformance(e.target.value)} />
                      {status}
                    </label>
                  ))}
                </div>

                <label className="block text-gray-700 font-semibold">Last Visited</label>
                <input type="datetime-local" value={lastvisitdate} onChange={(e)=>setLastvisitdate(e.target.value)} className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>

              <div className="space-y-4">
                <label className="block text-gray-700 font-semibold">Medical Issue</label>
                {["Yes","No"].map(opt => (
                  <label key={opt} className="flex items-center gap-1">
                    <input type="radio" name="medicalissue" value={opt} checked={medicalissue===opt} onChange={(e)=>setMedicalissue(e.target.value)} />
                    {opt}
                  </label>
                ))}

                <label className="block text-gray-700 font-semibold">Description</label>
                <textarea rows={3} value={description} onChange={(e)=>setDescription(e.target.value)} className="w-full border border-blue-400 px-4 py-2 rounded-md shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none" />

                {/* Health Status */}
                <label className="block text-gray-700 font-semibold">Health Status</label>
                {["Excellent","Good","Average","Bad"].map(opt=>(
                  <label key={opt} className="flex items-center gap-1">
                    <input type="radio" name="healthstatus" value={opt} checked={healthstatus===opt} onChange={(e)=>setHealthstatus(e.target.value)} />
                    {opt}
                  </label>
                ))}

                {/* Child Care Status */}
                <label className="block text-gray-700 font-semibold">Child Care Status</label>
                {["Excellent","Good","Bad","Well-Cared","Needs-Attention"].map(opt=>(
                  <label key={opt} className="flex items-center gap-1">
                    <input type="radio" name="childcarestatus" value={opt} checked={childcarestatus===opt} onChange={(e)=>setChildcarestatus(e.target.value)} />
                    {opt}
                  </label>
                ))}

                {/* Emotional Status */}
                <label className="block text-gray-700 font-semibold">Emotional Status</label>
                {["Excellent","Good","Bad","Happy","Stressed","Neutral"].map(opt=>(
                  <label key={opt} className="flex items-center gap-1">
                    <input type="radio" name="emotionalstatus" value={opt} checked={emotionalstatus===opt} onChange={(e)=>setEmotionalstatus(e.target.value)} />
                    {opt}
                  </label>
                ))}

                {/* Physical Condition */}
                <label className="block text-gray-700 font-semibold">Physical Condition</label>
                {["Excellent","Good","Bad"].map(opt=>(
                  <label key={opt} className="flex items-center gap-1">
                    <input type="radio" name="physicalcondition" value={opt} checked={physicalcondition===opt} onChange={(e)=>setPhysicalcondition(e.target.value)} />
                    {opt}
                  </label>
                ))}
              </div>
            </form>

            <div className="flex flex-wrap items-center pt-4 justify-end gap-2">
              <button onClick={closeModal} className="rounded-md border border-transparent py-2 px-4 text-sm text-slate-600 hover:bg-slate-100 transition-all">Cancel</button>
              <button onClick={submitReport} className="rounded-md bg-green-600 py-2 px-4 text-white text-sm shadow-md hover:shadow-lg transition-all">Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
