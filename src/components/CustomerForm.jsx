
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import CustomerSchema from "@/lib/CustomerSchema";

const CustomerForm = ({ addCustomer }) => {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(CustomerSchema),
  });

  const submit = (data) => {
    addCustomer(data);
    reset();
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow">

      <h2 className="mb-5 text-xl font-bold">
        Add New Customer
      </h2>

      <form onSubmit={handleSubmit(submit)}
        className="grid grid-cols-1 gap-4 md:grid-cols-2">

        <div>
          <label className="mb-1 block font-medium">
            Customer Name
          </label>
          <input
            {...register("name")}
            placeholder="Enter customer name"
            className="w-full rounded border p-2"
          />
          <p className="text-sm text-red-500">
            {errors.name?.message}
          </p>
        </div>

        <div>
          <label className="mb-1 block font-medium">
            Email
          </label>
          <input
            {...register("email")}
            placeholder="Enter email"
            className="w-full rounded border p-2"
          />
          <p className="text-sm text-red-500">
            {errors.email?.message}
          </p>
        </div>

        <div>
          <label className="mb-1 block font-medium">
            Phone Number
          </label>
          <input
            {...register("phone")}
            placeholder="Enter 10-digit mobile number"
            className="w-full rounded border p-2"
          />
          <p className="text-sm text-red-500">
            {errors.phone?.message}
          </p>
        </div>

        <div>
          <label className="mb-1 block font-medium">
            City
          </label>
          <input
            {...register("city")}
            placeholder="Enter city"
            className="w-full rounded border p-2"
          />
          <p className="text-sm text-red-500">
            {errors.city?.message}
          </p>
        </div>

        <div className="md:col-span-2">
          <label className="mb-1 block font-medium">
            Address
          </label>
          <textarea
            {...register("address")}
            placeholder="Enter customer address"
            className="w-full rounded border p-2"
            rows="3"
          />
          <p className="text-sm text-red-500">
            {errors.address?.message}
          </p>
        </div>

        <div>
          <label className="mb-1 block font-medium">
            Customer Type
          </label>
          <select
            {...register("customerType")}
            className="w-full rounded border p-2"
          >
            <option value="Individual">Individual</option>
            <option value="Business">Business</option>
          </select>
          <p className="text-sm text-red-500">
            {errors.customerType?.message}
          </p>
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            className="w-full rounded bg-blue-600 p-2 font-semibold text-white hover:bg-blue-700"
          >
            Add Customer
          </button>
        </div>

      </form>
    </div>
  );
};

export default CustomerForm;
