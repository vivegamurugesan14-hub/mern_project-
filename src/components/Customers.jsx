
import React, { useState, useEffect } from "react";
import CustomerForm from "./CustomerForm";
import CustomerDetails from "./CustomerDetails";

function Customers() {

  const [customers, setCustomers] = useState([]);

  // Runs whenever customers change
  useEffect(() => {
    console.log("Total Customers:", customers.length);
  }, [customers]);

  // Add customer
  const addCustomer = (data) => {
    setCustomers([...customers, data]);
  };

  return (
    <div className="flex-1 bg-gray-100 p-6">

      <h2 className="mb-5 text-2xl font-bold">
        Customers Management
      </h2>

      <CustomerForm addCustomer={addCustomer} />

      <h3 className="mt-6 mb-4 text-xl font-bold">
        Customer Details ({customers.length})
      </h3>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

        {customers.map((customer, index) => (
          <CustomerDetails
            key={index}
            customer={customer}
          />
        ))}

      </div>

    </div>
  );
}

export default Customers;
