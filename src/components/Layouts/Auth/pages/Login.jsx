import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Authcontext } from "../../../../contextApi/authContext";

const Login = () => {
  let [users, setusers] = useState([]);
  // let Users = []
  let naviagete = useNavigate();
  let navaiget = useNavigate();
  let loggedinuser = useContext(Authcontext);

  useEffect(() => {
    let usersFromLocal = JSON.parse(localStorage.getItem("users"));
    setusers(usersFromLocal);
  }, []);

  //   console.log(users);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(users);

    users.map((item) => {
      // console.log(item);

      if (item.email == formData.email && item.password == formData.password) {
        localStorage.setItem("loggedin", JSON.stringify(item));
        // console.log(item.email,formData.email);
        naviagete("/");
      } else {
      }
    });

    // let restierData = [...users, formData];

    // console.log(formData);
    // naviagete("/");
  };

  return (
    <>
      {loggedinuser?.loggedInuser?.email ? (
        navaiget("/")
      ) : (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 px-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">
                🔐
              </div>

              <h1 className="text-3xl font-bold text-gray-800">
                Welcome Back!
              </h1>

              <p className="text-gray-500 mt-2">Please login to your account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  value={formData.email}
                  onChange={handleChange}
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm text-indigo-600 hover:underline"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <input
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  name="password"
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember"
                  className="w-4 h-4 accent-indigo-600"
                />
                <label htmlFor="remember" className="text-sm text-gray-600">
                  Remember me
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition duration-300 shadow-lg shadow-indigo-200"
              >
                Sign In
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-8">
              Don't have an account?{" "}
              <Link
                to="/auth/register"
                className="text-indigo-600 font-semibold hover:underline"
              >
                Register Up
              </Link>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;
