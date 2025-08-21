import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function HomePage() {
    const navigate = useNavigate();

    return (
        <div className='flex items-center justify-center min-h-screen p-5   bg-gray-100  border border-black  rounded-2xl'>
            <div className='flex  items-end bg-white shadow-md rounded-xl p-8 w-full max-w-sm h-[100vh] '>
                <div className='flex flex-col gap-4'>
                <h1 className='text-3xl font-bold '>Welcome to PopX</h1>
                <p className='text-lg text-gray-500' >Lorem ipsum dolor sit amet consectetur adipisicing elit. </p>
                <div className='w-full flex flex-col items-center gap-3'>
                    <button className= 'w-full py-3 px-3 bg-purple-700 font-semibold text-[18px] text-white rounded-lg' onClick={() => navigate("/account") }>Create Account</button>
                    <button className='w-full py-4 px-3 bg-gray-400 text-black  text-[18px] font-semibold rounded-lg' onClick={() => navigate("/sign")} >Already Registered?Login</button>
                </div>
                </div>
            </div>
        </div>
    )
}
