import { NavLink, Outlet } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function MainLayout() {
  const linkStyle =
    "block px-3 py-2 rounded hover:bg-gray-700 transition";

  const activeStyle = "bg-gray-700";
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-gray-900 text-white p-5">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>

        <nav className="space-y-2">

          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Tasks
          </NavLink>

          <NavLink
            to="/users"
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Users
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `${linkStyle} ${isActive ? activeStyle : ""}`
            }
          >
            Settings
          </NavLink>

        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">

        {/* Top Navbar */}
        <div className="bg-white shadow p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">Admin Dashboard</h1>

          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Welcome, Admin</span>
            <button
  onClick={() => {
    localStorage.removeItem("isAuthenticated");
    navigate("/login");
  }}
  className="bg-blue-500 text-white px-3 py-1 rounded"
>
  Logout
</button>
          </div>
        </div>

        {/* Dynamic Page Content */}
        <div className="p-6 flex-1">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default MainLayout;