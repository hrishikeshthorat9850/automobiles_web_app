// ProfilePopup.jsx
import { supabase } from "@/supabase/supabaseClient";
import React, { useRef, useEffect, useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
export default function ProfilePopup({ user, open, setOpen }) {
  const popupRef = useRef(null);
  const [currUser,setcurrUser] = useState(null);
  const [error,setError] = useState(null);
  useEffect(()=>{
    const getCurrUser = async ()=>{
      if(user?.id){
        const {data,error} = await supabase
          .from("userinfo")
          .select("*")
          .eq("id",user.id)
          .single()
        if(data){
          setcurrUser(data);
        }else{
          setError(error);
        }
      }
    }
    getCurrUser();
  },[currUser])
  useEffect(() => {
    function handleClickOutside(e) {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    user ? 
    <div
      ref={popupRef}
      className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50 p-4"
    >
    <div className="flex flex-col gap-2 justify-center items-center">
      <p className="font-semibold text-black">{currUser.firstName + " " + currUser.lastName}</p>
      <p className="text-sm text-gray-600 ">{user?.email || "No email"}</p>
      
      <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
        <FaShoppingCart size={20} />
        View Cart
      </button>
    </div> 
      <button
        onClick={() => setOpen(false)}
        className="mt-3 ml-17 text-white hover:underline cursor-pointer text-sm bg-black p-2 rounded-full"
      >
        Close
      </button>
      
    </div> : null
  );
}
