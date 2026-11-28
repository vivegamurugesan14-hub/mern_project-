import React, { useState, useEffect } from 'react'
import RepairCard from '../components/RepairCard'

function Dashboard() {

  const [totalRepairs, setTotalRepairs] = useState(6)

  useEffect(() => {
    console.log("Total repairs:", totalRepairs)
  }, [totalRepairs])

  const handleRepairClick = () => {
    setTotalRepairs(totalRepairs + 1)
  }
  return (
    <div className="flex-1 bg-gray-100 p-6">

      <h2 className="mb-5 text-2xl font-bold">
        Repair Dashboard
      </h2>

      <div
        onClick={handleRepairClick}
        className="mb-5 cursor-pointer rounded-lg bg-white p-5 shadow"
      >
        <h3 className="text-lg font-semibold">
          Total Repairs
        </h3>

        <p className="text-2xl font-bold">
          {totalRepairs}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

        <RepairCard
          repair="AC Repair"
          count="1"
        />

        <RepairCard
          repair="Laptop Repair"
          count="2"
        />

        <RepairCard
          repair="Washing Machine Repair"
          count="3"
        />

      </div>

    </div>
  )
}

export default Dashboard