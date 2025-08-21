import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import SignUp from './pages/SignUp'
import CreateAccount from './pages/CreateAccount'
import Profile from './component/Profile'

export default function App() {
  return (
    <div>
      <Routes >
        <Route path="/" element={<Home />} />
        <Route path="/sign" element={<SignUp />} />
        <Route path="/account" element={<CreateAccount />} />
                <Route path="/profile" element={<Profile />} />

      </Routes>
    </div>
  )
}
