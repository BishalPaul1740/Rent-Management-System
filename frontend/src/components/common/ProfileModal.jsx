import { useAuth } from "../../context/AuthContext";

const ProfileModal = ({ onClose }) => {

  const { user } = useAuth();

  return (

    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-white p-6 rounded-xl w-[90%] max-w-md">

        <div className="flex justify-between items-center mb-5">

          <h2 className="text-2xl font-bold">
            Profile Details
          </h2>

          <button
            onClick={onClose}
            className="text-red-500 text-xl"
          >
            X
          </button>

        </div>

        <div className="space-y-4">

          <div>
            <p className="text-gray-500">Name</p>
            <h3 className="font-semibold">
              {user?.name}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">Email</p>
            <h3 className="font-semibold">
              {user?.email}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">Phone</p>
            <h3 className="font-semibold">
              {user?.phone || "Not Added"}
            </h3>
          </div>

          <div>
            <p className="text-gray-500">Role</p>
            <h3 className="font-semibold capitalize">
              {user?.role}
            </h3>
          </div>

        </div>

      </div>

    </div>
  );
};

export default ProfileModal;