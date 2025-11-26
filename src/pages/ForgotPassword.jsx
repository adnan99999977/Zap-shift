import React from 'react'
import { Link } from 'react-router'

const ForgotPassword = () => {
  return (
     <div className="flex justify-center outline outline-primary rounded-xl px-10 items-center py-7">
          <div className="w-full max-w-sm">
            
            {/* Heading */}
            <h1 className="text-3xl font-bold">Forgot Password</h1>
            <p className="text-gray-600 mt-1 mb-6">Enter your email address and we’ll send you a reset link.</p>
    
            {/* Email */}
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              placeholder="Email"
              className="w-full mt-1 mb-4 px-3 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-black/40"
            />
            {/* Login Button */}
            <button className="w-full mt-4 bg-[#D7F484] hover:bg-[#cbe65d] text-black font-semibold py-2 rounded-lg transition">
              Send
            </button>
             <p className="text-sm pt-5 text-black">
            Remember Your Password?
            <Link to={"/login"} className="text-[#37470c] font-medium hover:underline hover:text-[#5b6d2b]">
              {" "}
              Login
            </Link>
          </p>
  
          </div>
        </div>
  )
}

export default ForgotPassword