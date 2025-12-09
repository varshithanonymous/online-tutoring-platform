"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <div className="h-screen w-screen flex">
      {/* Left Section */}
      <div
        className="hidden md:flex flex-1 bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1642143231828-786fbd515a13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w4NDAxMzJ8MHwxfHNlYXJjaHw4fHxvbmxpbmUlMjB0dXRvcmluZyUyMHBsYXRmb3JtfGVufDB8fHx8MTc2NTI2MjM3Nnww&ixlib=rb-4.1.0&q=80&w=1080')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/20" />
        <div className="relative z-10 flex items-center justify-center h-full flex-col text-white p-8 text-center">
          <h1 className="text-4xl font-bold">Welcome to TutorSpace</h1>
          <p className="mt-4 text-lg">
            Your one-stop online platform for personalized tutoring
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 bg-white flex items-center justify-center p-6 md:px-20">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
            Login to Your Account
          </h2>
          <form className="space-y-6">
            {/* Email Input */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                required
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Password Input */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <div className="mt-1 relative">
                <input
                  type={passwordVisible ? "text" : "password"}
                  id="password"
                  required
                  className="block w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500"
                >
                  {passwordVisible ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Login
            </button>
          </form>

          {/* Social Login Buttons */}
          <div className="mt-6">
            <p className="text-sm text-gray-500 text-center mb-4">
              Or continue with
            </p>
            <div className="flex space-x-4">
              <button className="flex-grow px-4 py-2 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100">
                <img
                  src="/google-icon.svg"
                  alt="Google"
                  className="h-5 w-5 mr-2"
                />
                Google
              </button>
              <button className="flex-grow px-4 py-2 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100">
                <img
                  src="/github-icon.svg"
                  alt="GitHub"
                  className="h-5 w-5 mr-2"
                />
                GitHub
              </button>
              <button className="flex-grow px-4 py-2 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100">
                <img
                  src="/apple-icon.svg"
                  alt="Apple"
                  className="h-5 w-5 mr-2"
                />
                Apple
              </button>
            </div>
          </div>

          {/* Signup Link */}
          <p className="mt-6 text-center text-sm text-gray-500">
            Don’t have an account?{" "}
            <Link href="/signup">
              <a className="text-blue-600 hover:underline">Sign up</a>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
