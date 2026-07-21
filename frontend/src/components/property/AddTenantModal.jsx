import { useState } from "react";

import { addTenant } from "../../api/property/propertyApi";

const AddTenantModal = ({
  property,
  onClose,
  refresh,
}) => {

  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedUsername = username.trim();

    if (!trimmedUsername) {
      setError("Username is required");
      return;
    }

    try {
      setError("");

      await addTenant(property._id, {
        username: trimmedUsername,
      });

      refresh();
      onClose();
    } catch (error) {
      console.log(error);
      setError(error?.response?.data?.message || "Failed to assign tenant");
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
          placeholder="Enter tenant username"
          className="w-full border p-3 rounded mb-3"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        {error && (
          <p className="text-sm text-red-600 mb-4">{error}</p>
        )}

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