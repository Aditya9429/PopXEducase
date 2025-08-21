import React from "react";
import { useLocation } from "react-router-dom";

export default function Profile() {
  const { state } = useLocation(); 
  const { name, email, } = state || {};

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-5">
      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-md h-[100vh]">
        <h1 className="text-xl font-bold mb-4">Account Settings</h1>
        
        <div className="flex items-center gap-4 mb-4">
          <img
            src="/images/Men.avif"
            alt="profile"
            className="w-16 h-16  object-cover rounded-full"
          />
          <div>
            <h2 className="text-lg font-semibold">{name}</h2>
            <p className="text-gray-500">{email}</p>
          </div>
        </div>

       <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Rerum voluptas sed fuga eaque? Possimus vero cupiditate dicta ut, ab !</p>
      </div>
    </div>
  );
}
