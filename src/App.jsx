import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import { Route, Routes } from "react-router-dom";
import Customers from './components/Customers'
import Devices from './components/Devices'
import RepairRequests from './components/RepairRequest'
import TrackStatus from './components/TrackStatus'
import Technicians from './components/Technicians'
import Payments from './components/Payments'
const App = () => {
  return (
    <div>

      <Navbar />

      <div className="flex">

        <Sidebar />
        <Routes>
          
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/devices" element={<Devices />} />
          <Route path="/repair-requests" element={<RepairRequests />} />
          <Route path="/track-status" element={<TrackStatus />} />
          <Route path="/technicians" element={<Technicians />} />
          <Route path="/payments" element={<Payments />} />
        </Routes>
          
      </div>
        
    </div>
  )
}

export default App