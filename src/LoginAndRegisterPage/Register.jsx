import { useForm } from "react-hook-form";
import UseAuth from "../Hooks/UseAuth";
import SocialLogin from "./SocialLogin";
import { Link, useNavigate } from "react-router";
import axios from "axios";
import { useState } from "react";
import UseAxios from "../Hooks/UseAxios";
import Swal from "sweetalert2";

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { createUser, updateUserProfile } = UseAuth();
  const [profilePik, setProfilePik] = useState("");
  const axiosInStance = UseAxios();
  const navigate = useNavigate()

  const onSubmit = (data) => {
  createUser(data.email, data.password)
    .then(async (result) => {
      const user = result.user; 

      Swal.fire({
        icon: "success",
        title: "Registered successfully",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });

      // MongoDB-data
      const userInfo = {
        email: user.email,
        role: "tourist",
        name: data.name, 
        photo: profilePik,
        created_at: new Date().toISOString(),
        last_login: new Date().toISOString(),
      };
      await axiosInStance.post("/users", userInfo);

      // Firebase profile update
      const userProfile = {
        displayName: data.name,
        photoURL: profilePik,
      };
      await updateUserProfile(userProfile);
      
    })
    .catch((error) => {
      console.log(error);
    });
};


  const handleImagesUpload = async (e) => {
    const image = e.target.files[0];
    const formData = new FormData();
    formData.append("image", image);

    const imageUploadUrl = `https://api.imgbb.com/1/upload?key=${
      import.meta.env.VITE_images_upload_key
    }`;
    const res = await axios.post(imageUploadUrl, formData);
    setProfilePik(res.data.data.url);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-base-200 p-4">
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-2xl font-bold">Create Account!</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset className="fieldset">
            {/* Name field */}
            <label className="label">Your Name</label>
            <input
              type="text"
              {...register("name", { required: true })}
              className="input"
              placeholder="Your Name"
            />
            {errors.name?.type === "required" && (
              <p className="text-red-500">Name is required</p>
            )}

            {/* Image upload */}
            <label className="label">Your Picture</label>
            <input
              type="file"
              onChange={handleImagesUpload}
              className="input"
              accept="image/*"
            />

            {/* Email field */}
            <label className="label">Email</label>
            <input
              type="email"
              {...register("email", { required: true })}
              className="input"
              placeholder="Email"
            />
            {errors.email?.type === "required" && (
              <p className="text-red-500">Email is required</p>
            )}

            {/* Password field */}
            <label className="label">Password</label>
            <input
              type="password"
              {...register("password", {
                required: true,
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/,
                  message:
                    "Must include at least 1 uppercase and 1 lowercase letter",
                },
              })}
              placeholder="Password"
              className="input input-bordered w-full"
            />

            {/* Error messages */}
            {errors.password?.type === "required" && (
              <p className="text-red-500">Password is required</p>
            )}
            {errors.password?.type === "minLength" && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
            {errors.password?.type === "pattern" && (
              <p className="text-red-500">{errors.password.message}</p>
            )}

            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button onClick={()=>navigate('/')} className="btn text-black btn-primary mt-4">Register</button>
          </fieldset>
          <p>
            <small>
              Already Have An Account?{" "}
              <Link className="btn btn-link" to="/login">
                Login
              </Link>
            </small>
          </p>
        </form>
        <SocialLogin />
      </div>
    </div>
    </div>
  );
};

export default Register;


