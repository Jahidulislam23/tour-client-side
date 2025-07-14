import { useForm } from "react-hook-form";
import UseAuth from "../Hooks/UseAuth";
import SocialLogin from "./SocialLogin";
import { Link } from "react-router";
import axios from "axios";
import { useState } from "react";
import UseAxios from "../Hooks/UseAxios";
import Swal from "sweetalert2";
// import axios from "axios";
// import { updateProfile } from "firebase/auth";

const Register = () => {
  const { register, handleSubmit, formState:{errors} } = useForm();
  const {createUser,updateUserProfile} = UseAuth();
  const [profilePik, setProfilePik] = useState('');
  const axiosInStance = UseAxios();

  const onSubmit = (data) => {
    console.log(data);
    createUser(data.email, data.password)
    .then(async(result)=>{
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
                  title: "register successfully",
                });
        // update userInfo in the database
        const userInfo={
          email:data.email,
          role:'user',
          created_at:new Date().toISOString(),
          last_login:new Date().toISOString(),
        }
        const userRes = await axiosInStance.post('/users',userInfo)
        console.log(userRes.data)
      // update user profile
      const userProfile = {
        displayName:data.name,
        photoURL:profilePik

      }
      updateUserProfile( userProfile)
      .then(()=>{
        console.log('profile pik update ')
      })
      .catch((error)=>{
        console.log(error)
      })
    }).catch((error)=>{
        console.log(error)
    })
   
  };
  const handleImagesUpload =async (e) =>{
    const image = e.target.files[0]
    console.log(image)

    const formData = new FormData();
    formData.append('image',image)

    const imageUploadUrl = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_images_upload_key}`
    const res = await axios.post(imageUploadUrl,formData)
    setProfilePik(res.data.data.url)
  }
  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-2xl font-bold">Create Account!</h1>
        <form onSubmit={handleSubmit(onSubmit)}>
          <fieldset className="fieldset">
            {/* name field */}
            <label className="label">Your Name</label>
            <input
              type="text"
              {...register("name",{required:true})}
              className="input"
              placeholder="Your Name"
            />
            {
                errors.name?.type === 'required' && <p className="text-red-500"> email is require</p>
            }
            {/* image field */}
            <label className="label">Your Picture</label>
            <input
              type="file"
              onChange={handleImagesUpload}
              className="input"
              placeholder="Your Profile picture"
            />
            {/* <input
              type="photoURL"
              {...register("photoURL",{required:true})}
              className="input"
              placeholder="photoURL"
            /> */}
            {/* email field */}
            <label className="label">Email</label>
            <input
              type="email"
              {...register("email",{required:true})}
              className="input"
              placeholder="Email"
            />
            {
                errors.email?.type === 'required' && <p className="text-red-500"> email is require</p>
            }

            {/* <label className="label">Photo URl</label>
             */}


            <label className="label">Password</label>
            <input
              type="password"
              {...register("password",{required:true,minLength:6})}

              className="input"
              placeholder="Password"
            />
            {
              errors.password?.type === 'required' && <p className="text-red-500"> password is require</p>
            }
            {
              errors.password?.type === 'minLength' && <p className="text-red-500"> password must be 6 characters or longer=</p>
            }
            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn text-black btn-primary mt-4">Register</button>
          </fieldset>
          <p><small>Already Have A Account? <Link className="btn btn-link" to='/login'>Login</Link></small></p>
        </form>
        <SocialLogin></SocialLogin>
      </div>
    </div>
  );
};

export default Register;
