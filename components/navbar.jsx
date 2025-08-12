// Required for client-side interactivity in Next.js App Router
"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
// React imports
import { useEffect, useRef, useState } from "react";

// Icons from Font Awesome (via react-icons)
import { FaHome, FaCompass, FaPlus, FaUser, FaSignOutAlt ,FaShoppingCart } from "react-icons/fa";
import { useLogin } from "@/app/context/LoginContext";
import { supabase } from "@/supabase/supabaseClient";

export default function Sidebar() {
  const {user} = useLogin();
  const router = useRouter();
  const handleLogout = async ()=>{
    const {error} = await supabase.auth.signOut();
    router.push("/login");  
  }
  // 1️⃣ React state to track if sidebar is open
  const [isOpen, setIsOpen] = useState(false);

  // 2️⃣ React ref to reference the sidebar element for outside-click detection
  const sidebarRef = useRef(null);

  // 3️⃣ Handle clicks outside the sidebar (only for mobile)
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        sidebarRef.current && // Make sure the sidebar is mounted
        !sidebarRef.current.contains(event.target) && // If click is outside sidebar
        window.innerWidth < 768 // Only on small screens (mobile)
      ) {
        setIsOpen(false); // Close the sidebar
      }
    }

    // 🧩 Attach listener to whole page
    document.addEventListener("mousedown", handleClickOutside);

    // 🔁 Cleanup listener on component unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-3 bg-gray-800 text-white rounded-md shadow"
      >
        ☰
      </button>


      {/* 5️⃣ Sidebar container */}
      <div
        ref={sidebarRef}
        className={`${
          isOpen ? "block" : "hidden"
        } md:block fixed top-0 left-0 h-screen w-64 bg-gray-800 text-white flex flex-col p-4 space-y-6 overflow-y-auto z-40`}
      >
        {/* Site Title */}
      <Link href="/" className="flex items-center space-x-3 group transition-all duration-200">
        <div className="bg-white dark:bg-gray-900 p-1 rounded-xl shadow-md transition-transform group-hover:scale-105 m-auto">
          <Image
            src="/Logo2.png"
            alt="Virbhadra Logo"
            width={180}
            height={50}
            priority
          />
        </div>
      </Link>
          {/* Auth Buttons */}
        {!user ? 
        <div className=" flex flex-col gap-2">
          <a
            href="/login"
            className="text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
          >
            Login
          </a>
          <a
            href="/signup"
            className="text-center bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
          >
            Sign Up
          </a>
        </div>
        : null }

        {/* Navigation Menu */}
        <nav className="flex flex-col space-y-4">
          <Link href="/" className="flex items-center gap-3 hover:bg-gray-700 px-3 py-2 rounded">
            <FaHome /> Home
          </Link>
          <Link href="/explore" className="flex items-center gap-3 hover:bg-gray-700 px-3 py-2 rounded">
            <FaCompass /> Explore
          </Link>
          {user && (<>
          <Link href="/profile" className="flex items-center gap-3 hover:bg-gray-700 px-3 py-2 rounded">
            <FaUser /> Profile
          </Link>
          <Link href="/cart" className="flex items-center gap-3 hover:bg-gray-700 px-3 py-2 rounded">
            <FaShoppingCart />Cart
          </Link>

                
            <button 
              className="flex cursor-pointer items-center gap-3 hover:bg-gray-700 px-3 py-2 rounded"
              onClick={handleLogout}
            >                
              <FaSignOutAlt /> Logout
            </button></>) 
          }

        </nav>
      </div>
    </>
  );
}
