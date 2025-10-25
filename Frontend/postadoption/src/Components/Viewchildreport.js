import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewchildreport() {
  const [reportlist, setReportlist] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);
  const orphanstfid = sessionStorage.getItem("orphanstfid");
  const [orphanageId, setOrphanageId] = useState("");

  useEffect(() => {
    getOrphanStaff();
  }, []);

  useEffect(() => {
    if (orphanageId) {
      getReport();
    }
  }, [orphanageId]);

  // ✅ Get the logged-in orphan staff details to find orphanageId
  function getOrphanStaff() {
    axios
      .get(`http://localhost:8080/getorphanstaff/${orphanstfid}`)
      .then((res) => {
        const info = res.data;
        const id = info?.orphanages1?.orphanageid;
        if (id) setOrphanageId(id);
      })
      .catch((err) => toast.error(err.response?.data || "Error fetching staff details"));
  }

  // ✅ Fetch reports for this orphanage
  function getReport() {
    axios
      .get(`http://localhost:8080/getreport/${orphanageId}`)
      .then((res) => {
        setReportlist(res.data);
      })
      .catch((err) => toast.error(err.response?.data || "Error fetching reports"));
  }

  return (
    <div className="container mx-auto max-w-7xl py-8">
      <h1 className="text-3xl font-bold text-center text-pink-700 mb-6">
        📖 Child Reports
      </h1>

      {reportlist.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-pink-300 rounded-xl shadow-lg">
            <thead className="bg-pink-700 text-white text-sm">
              <tr>
                <th className="py-3 px-4 text-left">Child Name</th>
                <th className="py-3 px-4 text-left">Orphanage</th>
                <th className="py-3 px-4 text-left">School</th>
                <th className="py-3 px-4 text-left">Health</th>
                <th className="py-3 px-4 text-left">Child Status</th>
                <th className="py-3 px-4 text-left">Last Visit</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {reportlist.map((item) => (
                <tr
                  key={item.reportid}
                  className="border-b hover:bg-pink-50 transition duration-200"
                >
                  <div className="flex">
                  <td className="py-3 px-4">{item.childsdetails2?.childname}</td>
                    <img
                    src={item.childsdetails2?.photo}
                    alt="Mother"
                    className="w-16 h-16 rounded-full border-4 border-pink-400 object-cover shadow-md"
                  /></div>
                  <td className="py-3 px-4">{item.childsdetails2?.orphanages2?.name}</td>
                  <td className="py-3 px-4">{item.schoolname}</td>
                  <td className="py-3 px-4">{item.healthstatus}</td>
                  <td className="py-3 px-4">{item.childcarestatus}</td>
                  <td className="py-3 px-4">
                    {new Date(item.lastvisitdate).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => setSelectedReport(item)}
                      className="bg-pink-600 text-white px-3 py-1 rounded-lg hover:bg-pink-700 transition"
                    >
                      View More
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-gray-500 text-lg font-medium mt-10">
          No reports found yet.
        </p>
      )}

      {/* ✅ Modal Section */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-3xl p-6 rounded-3xl shadow-2xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold text-center text-pink-700 mb-4">
              {selectedReport.childsdetails2?.childname}’s Report
            </h2>

            <div className="flex justify-center gap-6 mb-4">
              <img
                src={selectedReport.childsdetails2?.photo}
                alt="Child"
                className="w-28 h-28 rounded-full border-4 border-pink-600 object-cover shadow-md"
              />
              <div className="flex flex-col justify-center text-center">
                <p className="font-semibold">{selectedReport.schoolname}</p>
                <p className="text-sm text-gray-500">{selectedReport.classname}</p>
              </div>
            </div>

            <div className="text-sm text-gray-700 space-y-2">
              <p><strong>School Performance:</strong> {selectedReport.schoolperformance}</p>
              <p><strong>Health Status:</strong> {selectedReport.healthstatus}</p>
              <p><strong>Child Status:</strong> {selectedReport.childcarestatus}</p>
              <p><strong>Emotional Status:</strong> {selectedReport.emotionalstatus}</p>
              <p><strong>Physical Status:</strong> {selectedReport.physicalcondition}</p>
              <p><strong>Height:</strong> {selectedReport.height}</p>
              <p><strong>Weight:</strong> {selectedReport.weight}</p>
              <p><strong>Medical Issue:</strong> {selectedReport.medicalissue}</p>
              {selectedReport.description && (
                <p><strong>Description:</strong> {selectedReport.description}</p>
              )}
              <p className="text-gray-500 text-xs mt-2">
                Last Updated: {new Date(selectedReport.lastvisitdate).toLocaleString()}
              </p>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setSelectedReport(null)}
                className="bg-gray-500 text-white px-5 py-2 rounded-lg hover:bg-gray-600 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
