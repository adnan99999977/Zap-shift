import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link } from "react-router";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex justify-center items-center px-4 py-10">
      <div className="w-full max-w-md  outline outline-primary rounded-xl p-6 sm:p-10 shadow-md">
        
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl font-bold">Welcome Back</h1>
        <p className="text-gray-600 mt-1 mb-6 text-sm sm:text-base">
          Login with ZapShift
        </p>

        {/* Email */}
        <label className="text-sm font-medium">Email</label>
        <input
          type="email"
          placeholder="Email"
          className="w-full mt-1 mb-4 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-black/40 text-sm sm:text-base"
        />

        {/* Password */}
        <label className="text-sm font-medium">Password</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="w-full mt-1 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-black/40 text-sm sm:text-base"
          />

          {/* Eye Icon */}
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          >
            {showPassword ? (
              <AiOutlineEyeInvisible size={20} />
            ) : (
              <AiOutlineEye size={20} />
            )}
          </button>
        </div>

        {/* Forgot Password */}
        <Link
          to="/forgot-password"
          className="text-xs sm:text-sm text-gray-600 hover:underline mt-2 inline-block"
        >
          Forget Password?
        </Link>

        {/* Login Button */}
        <button className="w-full mt-4 bg-[#D7F484] hover:bg-[#cbe65d] text-black font-semibold py-2 rounded-lg transition">
          Login
        </button>

        {/* Register */}
        <p className="text-sm text-gray-600 mt-4 text-center">
          Don’t have any account?{" "}
          <Link
            to="/register"
            className="text-green-600 font-medium hover:underline"
          >
            Register
          </Link>
        </p>

        {/* Divider */}
        <div className="my-4 flex items-center justify-center text-gray-400">
          <span className="text-sm">Or</span>
        </div>

        {/* Google Login */}
        <button className="w-full flex items-center justify-center gap-2 border py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition">
          <FcGoogle size={20} />
          <span className="text-sm font-medium">Login with Google</span>
        </button>
      </div>
    </div>
  );
}
