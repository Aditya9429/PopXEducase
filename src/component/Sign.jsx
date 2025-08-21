import React from "react";

export default function Sign() {
  
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-5">
      <div className="bg-white shadow-md rounded-xl p-8 w-full max-w-sm h-[100vh]">
        <h2 className="text-3xl font-bold text-gray-900 mb-2 max-w-[250px]">
          Sign in to your PopX account
        </h2>
        <p className="text-lg text-gray-500 font-medium mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
         
         <div className="relative">
        <div className="mb-4">
          <label className="absolute bottom-[89%] left-[3%] block text-sm font-medium  bg-white text-purple-600">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter email address"
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="mb-6">
          <label className="absolute top-[50%]  left-[3%] block text-sm font-medium bg-white text-purple-600">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter password"
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        </div>

        <button className="w-full bg-gray-400 text-white py-2 rounded-lg font-semibold hover:bg-gray-500 transition">
          Login
        </button>
      </div>
    </div>
  );
}
