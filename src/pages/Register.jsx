import React, { useState, useContext } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router";
import { AuthContext } from "../auth/AuthContext";

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { signInViaGoogle, registerUser, updateUser } = useContext(AuthContext);

  const handleSub = async (data) => {
    try {
      const { name, email, password, profileImage } = data;


      await registerUser(email, password);
      const photoURL = profileImage?.[0] ? URL.createObjectURL(profileImage[0]) : null;

      if (photoURL) {
        await updateUser({ displayName: name, photoURL });
      }

      console.log("User registered successfully!");
    } catch (err) {
      console.error("Registration error:", err);
    }
  };

  const handleGoogle = async () => {
    try {
      const result = await signInViaGoogle();
      console.log("Google login success:", result);
    } catch (err) {
      console.error("Google login error:", err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen lg:px-14 py-10 bg-[#fafdf0]">
      <div className="p-6 sm:p-8 outline outline-primary rounded-2xl shadow-lg w-full max-w-md bg-white">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold text-center mb-2">Create an Account</h1>
        <p className="text-center text-gray-500 mb-6 text-sm sm:text-base">
          Register with ZapShift
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(handleSub)} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              {...register("name", {
                required: "Name is required",
                maxLength: { value: 20, message: "Name cannot exceed 20 characters" },
                pattern: { value: /^[A-Za-z ]+$/i, message: "Name can only contain letters and spaces" },
              })}
              type="text"
              placeholder="Your Name"
              className="w-full p-3 mt-1 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D7F484] text-sm sm:text-base"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              {...register("email", {
                required: "Email Address is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                  message: "Please enter a valid email address",
                },
              })}
              type="email"
              placeholder="Your Email"
              className="w-full p-3 mt-1 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D7F484] text-sm sm:text-base"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              {...register("password", {
                required: "Password is required",
                minLength: { value: 8, message: "Password must be at least 8 characters" },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message: "Password must include uppercase, lowercase, number & special character",
                },
              })}
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full p-3 mt-1 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#D7F484] text-sm sm:text-base"
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 text-gray-500"
            >
              {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
            </button>
          </div>

          {/* Profile Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700">Profile Image</label>
            <input
              {...register("profileImage")}
              type="file"
              accept="image/*"
              className="w-full p-2 mt-1 border border-gray-300 rounded-lg text-sm"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 bg-[#D7F484] text-black font-bold rounded-lg hover:bg-[#96ae53] transition text-sm sm:text-base"
          >
            Register
          </button>
        </form>

        {/* Google Login & Links */}
        <div className="mt-6 text-center space-y-2">
          <p className="text-sm">
            Already have an account?{" "}
            <Link to="/login" className="ml-1 text-[#37470c] font-medium hover:underline">
              Login
            </Link>
          </p>

          <p className="text-sm">Or</p>

          <button
            onClick={handleGoogle}
            className="w-full flex items-center justify-center gap-2 border py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition text-sm"
          >
            <FcGoogle size={20} />
            <span>Login with Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
