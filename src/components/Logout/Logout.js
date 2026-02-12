import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import { FiLogOut } from "react-icons/fi";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Optional: Clear local storage or session if you saved the name there
    localStorage.clear(); 
    sessionStorage.clear();

    // 2. Redirect the user back to the login/landing page
    // Change "/" to "/login" if your login route is different
    navigate("/"); 
  };

  return (
    <button
      onClick={handleLogout}
      className="
        flex items-center gap-2
        bg-[#4B2E2B] 
        text-[#F5E6D3]
        px-4 py-2
        rounded-xl
        shadow-md
        hover:bg-[#3A231F]
        hover:scale-105
        transition-all duration-300
        cursor-pointer
        border-none
      "
    >
      <FiLogOut size={18} />
      <span className="font-medium">Logout</span>
    </button>
  );
};

export default Logout;