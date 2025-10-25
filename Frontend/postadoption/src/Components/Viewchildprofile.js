import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function Viewchildprofile() {
  const [reportlist, setReportlist] = useState([]);
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    displayallreport();
  }, []);

  // ✅ Fetch all reports
  function displayallreport() {
    axios
      .get("http://localhost:8080/displayallreport")
      .then((res) => setReportlist(res.data))
      .catch((err) => toast.error(err.response?.data));
  }

  return (
    <div className="container mx-auto max-w-7xl py-8">
      <h1 className="text-3xl font-bold text-center text-pink-700 mb-6">
        📅 Monthly Child Reports
      </h1>

      {reportlist.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-pink-300 rounded-xl shadow-lg">
            <thead className="bg-pink-700 text-white text-sm">
              <tr>
                <th className="py-3 px-4 text-left">Child Name</th>
                <th className="py-3 px-4 text-left">Month</th>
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
                    className="w-24 h-24 rounded-full border-4 border-pink-400 object-cover shadow-md"
                  /></div>
                  <td className="py-3 px-4">
                    {new Date(item.lastvisitdate).toLocaleString("default", {
                      month: "long",
                      year: "numeric",
                    })}
                  </td>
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
            <h2 className="text-2xl font-bold text-center text-pink-700 mb-6">
              👨‍👩‍👧 {selectedReport.childsdetails2?.childname}’s Family Report
            </h2>

            {/* 🧒 Child + Parents Section */}
            <div className="flex flex-col items-center gap-6 mb-6">
              {/* Child */}
              <div className="flex flex-col items-center">
                <img
                  src={selectedReport.childsdetails2?.photo}
                  alt="Child"
                  className="w-28 h-28 rounded-full border-4 border-pink-600 object-cover shadow-md"
                />
                <p className="mt-2 font-semibold text-lg text-pink-700">
                  {selectedReport.childsdetails2?.childname}
                </p>
                <p className="text-sm text-gray-500">
                  {selectedReport.classname}
                </p>
              </div>

              {/* Parents Row */}
              <div className="flex justify-center items-center gap-12">
                <div className="flex flex-col items-center">
                  <img
                    src={selectedReport.childsdetails2?.fatherphoto}
                    alt="Father"
                    className="w-24 h-24 rounded-full border-4 border-blue-500 object-cover shadow-md"
                  />
                  <p className="mt-2 font-semibold text-gray-700">{selectedReport.childsdetails2?.adoptedfather}</p>
                </div>

                <div className="flex flex-col items-center">
                  <img
                    src={selectedReport.childsdetails2?.motherphoto}
                    alt="Mother"
                    className="w-24 h-24 rounded-full border-4 border-pink-400 object-cover shadow-md"
                  />
                  <p className="mt-2 font-semibold text-gray-700">{selectedReport.childsdetails2?.adoptedmother}</p>
                </div>
              </div>
            </div>

            {/* 📋 Report Details */}
            <div className="text-sm text-gray-700 space-y-2 px-2">
              <p>
                <strong>School Name:</strong> {selectedReport.schoolname}
              </p>
              <p>
                <strong>School Performance:</strong>{" "}
                {selectedReport.schoolperformance}
              </p>
              <p>
                <strong>Health Status:</strong> {selectedReport.healthstatus}
              </p>
              <p>
                <strong>Child Status:</strong> {selectedReport.childcarestatus}
              </p>
              <p>
                <strong>Emotional Status:</strong>{" "}
                {selectedReport.emotionalstatus}
              </p>
              <p>
                <strong>Physical Status:</strong>{" "}
                {selectedReport.physicalcondition}
              </p>
              <p>
                <strong>Height:</strong> {selectedReport.height} cm
              </p>
              <p>
                <strong>Weight:</strong> {selectedReport.weight} kg
              </p>
              <p>
                <strong>Medical Issue:</strong> {selectedReport.medicalissue}
              </p>
              {selectedReport.description && (
                <p>
                  <strong>Description:</strong> {selectedReport.description}
                </p>
              )}
              <p className="text-gray-500 text-xs mt-3">
                Last Updated:{" "}
                {new Date(selectedReport.lastvisitdate).toLocaleString()}
              </p>
            </div>

            {/* Close Button */}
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
