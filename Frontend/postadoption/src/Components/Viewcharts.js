import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function Viewcharts() {
  const [reportlist, setReportlist] = useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  // Fetch all reports
  const fetchReports = () => {
    axios
      .get("http://localhost:8080/displayallreport")
      .then((res) => setReportlist(res.data))
      .catch((err) => toast.error(err.response?.data));
  };

  // Group reports by child
  const getReportsByChild = (childname) => {
    return reportlist
      .filter((r) => r.childsdetails2?.childname === childname)
      .sort((a, b) => new Date(a.lastvisitdate) - new Date(b.lastvisitdate))
      .map((r) => ({
        month: new Date(r.lastvisitdate).toLocaleString("default", {
          month: "short",
          year: "numeric",
        }),
        health: r.healthstatus ? convertStatusToNumber(r.healthstatus) : 0,
        school: r.schoolperformance
          ? convertStatusToNumber(r.schoolperformance)
          : 0,
        emotional: r.emotionalstatus
          ? convertStatusToNumber(r.emotionalstatus)
          : 0,
      }));
  };

  // Convert qualitative status to numeric for chart
  const convertStatusToNumber = (value) => {
    switch (value?.toLowerCase()) {
      case "excellent":
        return 5;
      case "good":
        return 4;
      case "average":
        return 3;
      case "poor":
        return 2;
      case "bad":
        return 1;
      default:
        return 0;
    }
  };

  // Get unique child names
  const childNames = [...new Set(reportlist.map((r) => r.childsdetails2?.childname))];

  return (
    <div className="container mx-auto max-w-7xl py-8">
      <h1 className="text-3xl font-bold text-center text-pink-700 mb-8">
        📊 Monthly Progress of All Children
      </h1>

      {childNames.length === 0 && (
        <p className="text-center text-gray-500 text-lg font-medium">
          No reports found yet.
        </p>
      )}

      <div className="space-y-10">
        {childNames.map((name) => {
          const data = getReportsByChild(name);
          if (data.length === 0) return null;

          const childDetails = reportlist.find(
            (r) => r.childsdetails2?.childname === name
          ).childsdetails2;

          return (
            <div key={name} className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="flex items-center gap-6 mb-4">
                <img
                  src={childDetails?.photo}
                  alt={name}
                  className="w-20 h-20 rounded-full border-4 border-pink-600 object-cover"
                />
                <div>
                  <h2 className="text-xl font-bold text-pink-700">{name}</h2>
                  <p className="text-gray-500 text-sm">{childDetails?.classname}</p>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 5]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="health" fill="#f472b6" name="Health" />
                  <Bar dataKey="school" fill="#60a5fa" name="School Performance" />
                  <Bar dataKey="emotional" fill="#facc15" name="Emotional Status" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          );
        })}
      </div>
    </div>
  );
}
