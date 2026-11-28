
import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="w-59 min-h-235 bg-gray-200 p-5 flex flex-col">

      <h2 className="font-bold text-lg mb-4">
        Menu
      </h2>

      <Link to="/dashboard" className="mt-3">
        Dashboard
      </Link>

      <Link to="/customers" className="mt-3">
        Customers
      </Link>

      <Link to="/devices" className="mt-3">
        Devices
      </Link>

      <Link to="/repair-requests" className="mt-3">
        Repair Requests
      </Link>

      <Link to="/track-status" className="mt-3">
        Track Status
      </Link>

      <Link to="/technicians" className="mt-3">
        Technicians
      </Link>

      <Link to="/payments" className="mt-3">
        Payments
      </Link>
       <p className="mt-100 ">Settings</p>
    </div>
  )
}

export default Sidebar
