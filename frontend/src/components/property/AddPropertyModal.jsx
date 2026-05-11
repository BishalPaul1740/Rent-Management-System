import { useState } from "react";

import { createProperty } from "../../api/property/propertyApi";

const AddPropertyModal = ({ onClose, refresh }) => {

  const [formData, setFormData] = useState({
    title:"",
    address:"",
    city:"",
    state:"",
    rentAmount:"",
    description:"",
  });

  const handleChange = (e)=>{

    setFormData({
      ...formData,
      [e.target.name]:e.target.value,
    });
  };

  const handleSubmit = async(e)=>{

    e.preventDefault();

    try {

      await createProperty(formData);

      refresh();

      onClose();

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl w-[90%] max-w-lg"
      >

        <div className="flex justify-between mb-5">

          <h2 className="text-2xl font-bold">
            Add Property
          </h2>

          <button
            type="button"
            onClick={onClose}
          >
            X
          </button>

        </div>

        <div className="space-y-4">

          <input
            type="text"
            name="title"
            placeholder="Property Title"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          />

          <input
            type="text"
            name="address"
            placeholder="Address"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          />

          <input
            type="number"
            name="rentAmount"
            placeholder="Rent Amount"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Description"
            className="w-full border p-3 rounded"
            onChange={handleChange}
          />

          <button
            className="w-full bg-black text-white p-3 rounded-lg"
          >
            Create Property
          </button>

        </div>

      </form>

    </div>
  );
};

export default AddPropertyModal;