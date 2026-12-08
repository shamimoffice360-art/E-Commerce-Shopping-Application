import React, { useContext } from "react";
import { Outlet, useNavigate } from "react-router";
import { Authcontext } from "../../../../contextApi/authContext";

const Protected = () => {
  let navaiget = useNavigate();
  let loggedinuser = useContext(Authcontext);

  return (
    <>
      {loggedinuser?.loggedInuser?.email ? <Outlet /> : navaiget("/auth/login")}
    </>
  );
};

export default Protected;
