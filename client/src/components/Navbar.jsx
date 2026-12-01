import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-indigo-600 text-white px-4 py-3 flex justify-between items-center">
      <span className="font-bold text-lg">CRM</span>
      <div className="flex gap-4 items-center">
        {token ? (
          <>
            <Link to="/customers">Customers</Link>
            <button onClick={logout} className="bg-white text-indigo-600 px-3 py-1 rounded">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}