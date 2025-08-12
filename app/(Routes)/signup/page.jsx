"use client";
import Link from "next/link";
import Header from "@/components/Header";
import { useEffect, useState } from "react";
import { supabase } from "@/supabase/supabaseClient";
export default function Signup(){
    const [formData,setFormData] = useState({
        email : "",
        password :"",
        firstName :"",
        lastName : "",
        mobile : "",
        country : ""
    });
    const handleInputChange = (e)=>{
        let {name,value} = e.target;
        setFormData((prev)=>({...prev,[name]:value}))
    }

    const handleSubmit = async (e)=>{
        e.preventDefault();
        let {data : signupData,error : signUpError} = await supabase.auth.signUp({
            email : formData.email,
            password : formData.password
        })

        if(signUpError){
            console.log(signUpError.message)
        }else{
            console.log("SignUp successfull");
        }
        const userId = signupData.user?.id;
            if (userId) {
      const { error: insertError } = await supabase.from("userinfo").insert([
        {
          id: userId, // assuming you link by auth ID
          firstName: formData.firstName,
          lastName: formData.lastName,
        },
        ]);
        if (insertError) {
            setErrorMessage(insertError.message);
            return;
        }
        alert("Signup successful!");
        } else {
            setErrorMessage("Signup failed: user ID not returned.");
        }
    }

    return(
        <div>
        <Header />
        <div className="max-w-md mx-auto mt-10 p-8 bg-white shadow-2xl rounded-2xl">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Create an Account</h2>

            <form className="space-y-4" onSubmit={handleSubmit}> 
                <div className="flex gap-4">
                <div className="w-1/2">
                    <label className="block text-sm font-medium text-gray-700 mb-1" id="firstname">First Name</label>
                    <input
                    onChange={handleInputChange}
                    type="text"
                    placeholder="John"
                    name="firstName"
                    value={formData.firstName}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="w-1/2">
                    <label id="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                    <input
                    onChange={handleInputChange}
                    type="text"
                    placeholder="Doe"
                    name="lastName"
                    value={formData.lastName}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                </div>

                <div className="flex gap-4">
                <div className="w-1/3">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Country Code</label>
                    <select onChange={handleInputChange} id="country" name="country" value={formData.country} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                    <option value="+91">🇮🇳 +91</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+61">🇦🇺 +61</option>
                    <option value="+81">🇯🇵 +81</option>
                    </select>
                </div>

                <div className="w-2/3">
                    <label id="mobile" className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                    <input
                    onChange={handleInputChange}
                    type="tel"
                    placeholder="9876543210"
                    name="mobile"
                    value={formData.mobile}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                </div>

                <div>
                <label id="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input
                    type="email"
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    name="email"
                    value={formData.email}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                </div>

                <div>
                <label id="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                    onChange={handleInputChange}
                    type="password"
                    placeholder="••••••••"
                    name="password"
                    value={formData.password}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                </div>

                <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
                >
                Sign Up
                </button>
            </form>

            <p className="mt-4 text-sm text-center text-gray-500">
                Already have an account?{" "}
                <Link href="/login" className="text-blue-600 hover:underline">Log In</Link>
            </p>
            <p className="mt-4 text-sm text-center text-gray-500">
                Forgot Password ?{" "}
                <Link href="/resetpassword" className="text-blue-600 hover:underline">Log In</Link>
            </p>
        </div>
        </div>

    )
}