import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menu = [
    {
      name: "Dashboard",
      path: "/dashboard",
    },
    {
      name: "Test Creation",
      path: "/create-test",
    },
    {
      name: "Test Tracking",
      path: "/dashboard",
    },
  ];

  return (
    <div className="w-64 bg-white border-r min-h-screen">
      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-blue-600">
          PrepRoute
        </h1>
      </div>

      <div className="p-4 space-y-2">
        {menu.map(item => (
          <Link
            key={item.name}
            to={item.path}
            className={`block px-4 py-3 rounded-lg font-medium ${
              location.pathname === item.path
                ? "bg-blue-100 text-blue-600"
                : "hover:bg-gray-100"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;