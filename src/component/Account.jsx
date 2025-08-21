import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Account() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(
        { ...formData, [name]: value }
    );
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    
    navigate("/profile", { state: formData });
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-5 bg-gray-100">
      <form 
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-8 w-full max-w-sm"
      >
        <div className="flex flex-col gap-3 mb-10">
          <h1 className="text-2xl font-bold">Create Your PopX Account</h1>
          <div className="flex flex-col gap-8">

          <div className="relative ">
            <label className="absolute bottom-[71%]  left-[3%] bg-white">Full Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-400 rounded-lg focus:ring-2 focus:outline-none focus:ring-purple-500"
              required
            />
          </div>

          <div className="relative">
            <label className="absolute bottom-[71%]  left-[3%] bg-white">Phone Number <span className="text-red-500">*</span></label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-400 rounded-lg focus:ring-2 focus:outline-none focus:ring-purple-500"
              required
            />
          </div>

          <div className="relative">
            <label className="absolute bottom-[71%]  left-[3%] bg-white">Email Address <span className="text-red-500">*</span></label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-400 rounded-lg focus:ring-2 focus:outline-none focus:ring-purple-500"
              required
            />
          </div>

          <div className="relative">
            <label className="absolute bottom-[71%]  left-[3%] bg-white">Password <span className="text-red-500">*</span></label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-400 rounded-lg focus:ring-2 focus:outline-none focus:ring-purple-500"
              required
            />
          </div>

          <div className="relative">
            <label className="absolute bottom-[71%]  left-[3%] bg-white">Company Name <span className="text-red-500">*</span></label>
            <input
              type="text"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-400 rounded-lg focus:ring-2 focus:outline-none focus:ring-purple-500"
            />
          </div>

          <div className="">
            <h1 className="text-[#22272B] font-medium mb-2">
              Are you an agency? <span className="text-red-500">*</span>
            </h1>
            <div className="flex gap-4">
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                 
                
                />
                Yes
              </label>
              <label className="flex items-center gap-1">
                <input
                  type="radio"
                 
                />
                No
              </label>
            </div>
          </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-purple-700 text-white text-[18px] font-semibold hover:bg-purple-600 rounded-lg"
        >
          Create an Account
        </button>
      </form>
    </div>
  );
}
