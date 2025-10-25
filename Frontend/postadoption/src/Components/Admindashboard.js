import { Link, Outlet, useLocation } from "react-router-dom";
import {
  Home,
  Users,
  ShieldCheck,
  LogOut,
  Eye,
} from "lucide-react";
import { FaChartBar } from "react-icons/fa";

export default function Admindashboard() {
  const location = useLocation();

  // Full paths for proper comparison
  const menuItems = [
    { name: "Add Orphanages", path: "/Admindashboard/Addorphanages", icon: Home },
    { name: "Add Orphanages Staffs", path: "/Admindashboard/Addorphanagestaffs", icon: Users },
    { name: "Add Government Staffs", path: "/Admindashboard/Addgovtstaffs", icon: ShieldCheck },
    { name: "View Child Profile", path: "/Admindashboard/Viewchildprofile", icon: Eye },
    { name: "View Chart", path: "/Admindashboard/Viewcharts", icon: FaChartBar  },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Sidebar */}
      <aside className="w-72 bg-white/80 backdrop-blur-md shadow-2xl border-r border-gray-200 p-6 flex flex-col justify-between">
        <div>
          <h5 className="text-2xl font-bold text-blue-700 mb-8 text-center">
            Admin Dashboard
          </h5>

          <nav className="flex flex-col gap-3">
            {menuItems.map(({ name, path, icon: Icon }) => {
              // exact match for active menu
              const isActive = location.pathname === path;

              return (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300
                    ${isActive
                      ? "bg-blue-600 text-white shadow-lg scale-[1.02]"
                      : "hover:bg-blue-100 text-gray-700 hover:text-blue-800"
                    }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Logout */}
        <div className="mt-8">
          <Link
            to="/"
            className="flex items-center gap-3 p-3 rounded-xl text-red-600 hover:bg-red-100 transition-all duration-300"
          >
            <LogOut size={20} />
            <span className="font-medium">Log Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto bg-white/60 backdrop-blur-md shadow-inner">
        <div className="bg-white shadow-lg rounded-2xl p-8 border border-gray-100 min-h-[80vh]">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
