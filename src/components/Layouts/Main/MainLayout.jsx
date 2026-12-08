import React from "react";
import { Outlet } from "react-router";
import Navbar from "../../common/Navbar";

const MainLayout = () => {
  return (
    <div>
      <Navbar />
     <div className="container px-[10px] mx-auto">
         <Outlet />
     </div>
    </div>
  );
};

export default MainLayout;
