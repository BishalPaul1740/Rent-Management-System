import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import ProfileModal from "./ProfileModal";

const Topbar = () => {

  const navigate = useNavigate();

  const { logout } = useAuth();

  const [openProfile, setOpenProfile] = useState(false);

  const handleLogout = () => {

    logout();

    navigate("/login");
  };

  return (

    <>
    
      <div className="bg-black text-white px-6 py-4 flex justify-between items-center shadow-md">

        <h1 className="text-2xl font-bold">
          Rental Management System
        </h1>

        <div className="flex gap-4">

          <button
            onClick={() => setOpenProfile(true)}
            className="bg-white text-black px-4 py-2 rounded-lg font-medium"
          >
            View Profile
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-500 px-4 py-2 rounded-lg font-medium"
          >
            Logout
          </button>

        </div>

      </div>

      {
        openProfile && (
          <ProfileModal
            onClose={() => setOpenProfile(false)}
          />
        )
      }

    </>
  );
};

export default Topbar;