import React, { useContext } from "react";
import { Authcontext } from "../../../../contextApi/authContext";
import { useNavigate } from "react-router";

const Profile = () => {
    let naviagete = useNavigate()
  const { loggedInuser } = useContext(Authcontext);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto text-3xl font-bold">
            {loggedInuser?.name?.charAt(0)}
          </div>

          <h1 className="text-2xl font-bold text-gray-800 mt-4">
            {loggedInuser?.name}
          </h1>

          <p className="text-gray-500">{loggedInuser?.email}</p>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Full Name</p>
            <h3 className="font-semibold text-gray-800">
              {loggedInuser?.name}
            </h3>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Email Address</p>
            <h3 className="font-semibold text-gray-800">
              {loggedInuser?.email}
            </h3>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Account Status</p>
            <span className="text-green-600 font-semibold">Active</span>
          </div>
          <div onClick={()=>{
            localStorage.removeItem("loggedin")
            naviagete("/auth/login")
          }} className=" p-4 bg-amber-200 flex justify-center items-center rounded-xl">
            <button  className="text-red-600 font-semibold">LogOut</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
