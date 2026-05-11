import { useState } from "react";

import { addTenant } from "../../api/property/propertyApi";

const AddTenantModal = ({
  property,
  onClose,
  refresh,
}) => {

  const [tenantId, setTenantId] = useState("");

  const handleSubmit = async(e)=>{

    e.preventDefault();

    try {

      await addTenant(property._id, {
        tenantId,
      });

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
        className="bg-white p-8 rounded-2xl w-[90%] max-w-md"
      >

        <div className="flex justify-between mb-5">

          <h2 className="text-2xl font-bold">
            Add Tenant
          </h2>

          <button
            type="button"
            onClick={onClose}
          >
            X
          </button>

        </div>

        <input
          type="text"
          placeholder="Enter Tenant ID"
          className="w-full border p-3 rounded mb-5"
          onChange={(e)=>setTenantId(e.target.value)}
        />

        <button
          className="w-full bg-black text-white p-3 rounded-lg"
        >
          Assign Tenant
        </button>

      </form>

    </div>
  );
};

export default AddTenantModal;