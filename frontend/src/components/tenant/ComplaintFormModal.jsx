import {
  useState,
} from "react";

import {
  createComplaint,
} from "../../api/complaint/complaintApi";

const ComplaintFormModal = ({
  propertyId,
  closeModal,
  refresh,
}) => {

  const [description,
    setDescription] =
      useState("");

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        await createComplaint({

          propertyId:propertyId,

          description,
        });

        alert(
          "Complaint submitted"
        );

        refresh();

        closeModal();

      } catch (error) {

        console.log(error);

        alert(
          "Failed to create complaint"
        );
      }
    };

  return (

    <div
      className="
        fixed inset-0
        bg-black/40
        flex items-center
        justify-center
        z-50
      "
    >

      <div
        className="
          bg-white
          p-8
          rounded-2xl
          shadow-xl
          w-full
          max-w-lg
        "
      >

        <h2
          className="
            text-3xl
            font-bold
            mb-6
          "
        >
          Create Complaint
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <textarea
            rows={5}
            placeholder="Describe issue..."
            className="
              w-full
              border
              rounded-xl
              p-4
            "
            value={description}
            onChange={(e)=>
              setDescription(
                e.target.value
              )
            }
          />

          <div
            className="
              flex gap-4
              justify-end
            "
          >

            <button
              type="button"
              onClick={closeModal}
              className="
                bg-gray-200
                px-5
                py-3
                rounded-xl
              "
            >
              Cancel
            </button>

            <button
              className="
                bg-black
                text-white
                px-5
                py-3
                rounded-xl
              "
            >
              Submit
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default
ComplaintFormModal;