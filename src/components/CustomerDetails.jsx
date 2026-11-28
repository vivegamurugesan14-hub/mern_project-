
import React from "react";

const CustomerDetails = ({ customer }) => {
  return (
    <div className="rounded-lg border bg-white p-5 shadow-sm">

      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-lg font-bold">
          {customer.name}
        </h3>

        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700">
          {customer.customerType}
        </span>
      </div>

      <div className="space-y-2 text-sm text-gray-600">

        <p>
          <strong>Email:</strong> {customer.email}
        </p>

        <p>
          <strong>Phone:</strong> {customer.phone}
        </p>

        <p>
          <strong>Address:</strong> {customer.address}
        </p>

        <p>
          <strong>City:</strong> {customer.city}
        </p>

      </div>

    </div>
  );
};

export default CustomerDetails;
