import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between">
      <Link
            to={user ? "/" : "/login"}
            className="font-bold text-xl text-blue-600"
            >
            GigFlow
            </Link>


      <div className="space-x-4">
        {user ? (
          <>
            <span className="font-medium">Hi, {user.name}</span>

            <Link to="/create" className="font-medium">
              Create Gig
            </Link>

            <button
              onClick={logout}
              className="text-red-500 font-medium"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="font-medium">
              Login
            </Link>
            <Link to="/register" className="font-medium">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
