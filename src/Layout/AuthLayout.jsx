import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/Navbar/Navbar";
import logo from '../assets/lotties'


const AuthLayout = () => {
  return (
    <>
    <div className="pb-10 pt-2">
      <Navbar></Navbar>
    </div>
    <div className="p-12 bg-base-200">
        <div>
            {/* <ProFastLogo></ProFastLogo> */}
        </div>
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="flex-1">
            <img
          src={logo}
          className=""
        />
        </div>
        <div className="flex-1">
          <Outlet></Outlet>
        </div>
      </div>
    </div>
    </>
  );
};

export default AuthLayout;
