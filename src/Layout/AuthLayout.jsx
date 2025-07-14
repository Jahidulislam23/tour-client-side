import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/Navbar/Navbar";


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
            {/* <img
          src={authImg}
          className="max-w-sm rounded-lg shadow-2xl"
        /> */}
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
