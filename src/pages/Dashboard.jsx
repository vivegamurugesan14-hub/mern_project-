import React from 'react'
import RepairCard from '../components/RepairCard'

function Dashboard() {
  return (
    <div className="flex-1 bg-gray-100 p-6">

      <h2 className="mb-5 text-2xl font-bold">
        Repair Dashboard
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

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