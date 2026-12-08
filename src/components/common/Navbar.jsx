import React, { useContext } from "react";
import { Link } from "react-router";
import { Authcontext } from "../../contextApi/authContext";

const Navbar = () => {
  let userLoggedInData = useContext(Authcontext);

  console.log(userLoggedInData);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-[10px]  ">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-indigo-600">
            My<span className="text-gray-800">App</span>
          </Link>
          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-indigo-600 font-medium transition"
            >
              Home
            </Link>

            <Link
              to="/products"
              className="text-gray-700 hover:text-indigo-600 font-medium transition"
            >
              Products
            </Link>

            <Link
              to="/services"
              className="text-gray-700 hover:text-indigo-600 font-medium transition"
            >
              Services
            </Link>

            <Link
              to="/contact"
              className="text-gray-700 hover:text-indigo-600 font-medium transition"
            >
              Contact
            </Link>
          </div>
          {/* Auth Buttons */}
          {userLoggedInData?.loggedInuser?.email ? (
          <Link to={"/profile"}>{ userLoggedInData.loggedInuser.name}</Link>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                to="/auth/login"
                className="text-indigo-600 font-semibold hover:text-indigo-800 transition"
              >
                Login
              </Link>

              <Link
                to="/auth/register"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg font-medium transition"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
