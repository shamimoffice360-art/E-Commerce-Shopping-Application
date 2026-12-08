import React, { createContext, useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import AuthLayout from "./components/Layouts/Auth/AuthLayout";
import Register from "./components/Layouts/Auth/pages/Register";
import Login from "./components/Layouts/Auth/pages/Login";
import MainLayout from "./components/Layouts/Main/MainLayout";
import Home from "./components/Layouts/Main/pages/Home";
import Products from "./components/Layouts/Main/pages/Products";
import Details from "./components/Layouts/Main/pages/Details";
import MyCards from "./components/Layouts/Main/pages/MyCards";
import Profile from "./components/Layouts/Main/pages/Profile";
import Orders from "./components/Layouts/Main/pages/Orders";
import { Authcontext } from "./contextApi/authContext";
import Protected from "./components/Layouts/Auth/pages/Protected";
import DashboardLayout from "./components/Layouts/Dashboard/DashboardLayout";

const App = () => {
  let [loggedInuser, setLoggedinUser] = useState({});

  useEffect(() => {
    setLoggedinUser(JSON.parse(localStorage.getItem("loggedin")));
  }, []);

  return (
    <>
      <Authcontext.Provider value={{ loggedInuser, setLoggedinUser }}>
        <Routes>
          {/* auth */}
          <Route path="auth" element={<AuthLayout />}>
            <Route path="login" element={<Login />}></Route>
            <Route path="register" element={<Register />}></Route>
          </Route>

          {/* main */}
          <Route path="" element={<MainLayout />}>
            <Route path="" element={<Home />}></Route>
            <Route path="products" element={<Products />}></Route>
            <Route path="details" element={<Details />}></Route>
            <Route path="myCard" element={<MyCards />}></Route>
            <Route path="profile" element={<Profile />}></Route>
            <Route path="orders" element={<Orders />}></Route>
          </Route>

          {/* Dashboard */}

          <Route element={<Protected />}>
            <Route
              path="/dashboard"
              element={<DashboardLayout></DashboardLayout>}
            ></Route>
          </Route>
        </Routes>
      </Authcontext.Provider>
    </>
  );
};

export default App;
