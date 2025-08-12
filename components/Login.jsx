"use client";
import { useState,useEffect } from "react"
import { supabase } from "@/supabase/supabaseClient";
import { useRouter } from "next/navigation";
export default function Login(){
    const router = useRouter();
    const [formdata,setformData] = useState({
        email : "",
        password : ""
    });
    const handleInputChange = (event)=>{
        const {name,value} = event.target;
        setformData((prev)=>({...prev,[name]:value}));
    };

    const handleSubmit = async (e)=>{
        e.preventDefault();
        const {data,error} = await supabase.auth.signInWithPassword({
            email : formdata.email,
            password : formdata.password
        });

        if(!error){
            router.push("/explore");
        }else{
            console.log("User Doesn't Exists");
        }
    }

    useEffect(() => {
        console.log("Updated formdata:", formdata);
    }, [formdata]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800 px-4">
        <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-6">
            Login to Your Account
            </h2>

            <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Email
                </label>
                <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                className="mt-1 w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white"
                value={formdata.email}
                onChange={handleInputChange}
                />
            </div>

            <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Password
                </label>
                <input
                id="password"
                type="password"
                name="password"
                placeholder="••••••••"
                className="mt-1 w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 dark:text-white"
                value={formdata.password}
                onChange={handleInputChange}
                />
            </div>

            <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
            >
                Sign In
            </button>
            </form>

            <p className="mt-4 text-sm text-center text-gray-600 dark:text-gray-400">
            Don’t have an account?{" "}
            <a href="/register" className="text-blue-600 dark:text-blue-400 hover:underline">
                Sign up
            </a>
            </p>
        </div>
        </div>
    );
}
