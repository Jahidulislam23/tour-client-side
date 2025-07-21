import React from "react";
import { useForm } from "react-hook-form";
import UseAuth from "../Hooks/UseAuth";
import { Link, useLocation, useNavigate} from "react-router";
import SocialLogin from "./SocialLogin";
import Swal from "sweetalert2";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const {signIn} = UseAuth()
  const location = useLocation();
  const navigate = useNavigate()
  const from =location.state?.from || '/';

  const onSubmit = (data) => {
    console.log(data)
    signIn(data.email , data.password)
    .then((result)=>{
      console.log(result.user)
              const Toast = Swal.mixin({
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                  toast.onmouseenter = Swal.stopTimer;
                  toast.onmouseleave = Swal.resumeTimer;
                },
              });
              Toast.fire({
                icon: "success",
                title: " login successfully",
              });
              navigate(from)
    })
    .catch((error)=>{
      console.log(error)
    })
  };
  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200 p-4">
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-2xl font-bold">Please login</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              {...register("email")}
              className="input"
              placeholder="Email"
            />

            <label className="label">Password</label>
            <input
              type="password"
              {...register("password", {
                require: true,
                minLength: 6,
                // pattern:/^[A-Za-z]+$/i
              })}
              className="input"
              placeholder="Password"
            />
            {errors.password?.type === "required" && (
              <p className="text-red-500">password is require</p>
            )}
            {errors.password?.type === "minLength" && (
              <p className="text-red-500">
                password must be 6 characters or longer
              </p>
            )}
            <div>
              <a className="link link-hover">Forgot password?</a>
            
            </div>
            <button className="btn text-black btn-primary mt-4">Login</button>
          </fieldset>
          <p><small>New to this Website? <Link  className="btn btn-link" to='/register'>register</Link></small></p>
        </form>
        <SocialLogin></SocialLogin>
      </div>
    </div>
    </div>
  );
};

export default Login;
