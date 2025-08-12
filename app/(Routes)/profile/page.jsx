"use client";
import { useLogin } from "@/app/context/LoginContext";
import { supabase } from "@/supabase/supabaseClient";
import Image from "next/image";
import { useEffect, useState } from "react";
export default function Test() {
  const { user } = useLogin();
  const [userinfo,setuserInfo] = useState({});
  useEffect(()=>{
    const fetchProfile = async ()=>{
      const {data,error} = await supabase
        .from("userinfo")
        .select("*")
        .eq("id",user?.id)
        .single()
        setuserInfo(data);
    }
    fetchProfile();
  },[])

  useEffect(() => {
    console.log("Userinfo updated:", userinfo);
    console.log(user?.id);
  }, [userinfo]);
  return (
    <div className="flex flex-col items-center gap-4 mt-0 mr-22">
      <Image
        src="https://randomuser.me/api/portraits/men/1.jpg"
        alt="profile_photo"
        width={200}
        height={200}
        className="rounded-full object-cover"
      />
      <div className="max-w-md mx-auto mt-10 p-6 bg-gradient-to-br from-white to-gray-100 rounded-2xl shadow-xl">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">👤 User Information</h2>
        <div className="space-y-3 text-gray-700">
          <div className="flex justify-between">
            <span className="font-medium">First Name:</span>
            <span className="text-right">{userinfo?.firstName || "N/A"}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium">Last Name:</span>
            <span className="text-right">{userinfo?.lastName || "N/A"}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-medium ">Email:</span>
            <span className="text-right">{user?.email || "N/A"}</span>
          </div>
        </div>
      </div>
    </div>

  );
}
