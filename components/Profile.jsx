// Profile.jsx
"use client";
import { FaUserCircle } from "react-icons/fa";
import { useState } from "react";
import { useLogin } from "@/app/context/LoginContext";
import ProfilePopup from "./ProfileModal";

export default function Profile() {
  const { user, loading } = useLogin();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        className="w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center shadow-md hover:bg-gray-700 transition"
        onClick={() => setOpen(!open)}
      >
        <FaUserCircle size={24} />
      </button>

      <ProfilePopup user={user} open={open} setOpen={setOpen} />
    </div>
  );
}
