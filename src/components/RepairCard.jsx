function RepairCard(props) {
  return (
    <div className="bg-white p-5 rounded-lg shadow">

      <h2 className="text-lg font-bold">
        {props.repair}
      </h2>

      <p className="mt-2 text-gray-600">
        Count: {props.count}
      </p>

    </div>
  )
}

export default RepairCard