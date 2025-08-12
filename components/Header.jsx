// Header.jsx
"use client";
import Link from "next/link";
import Profile from "./Profile"; // adjust the path as needed
import { useLogin } from "@/app/context/LoginContext";

export default function Header() {
  const {user} = useLogin();
  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-md sticky top-0 z-50 hidden md:block">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center px-4 py-4">
        {/* Logo and Title */}
        <div className="flex items-center space-x-4">
          <h1 className="text-xl sm:text-2xl font-bold tracking-wide">
            Virbhadra Automobiles & Oil Services
          </h1>
        </div>

        {/* Navigation */}
        <nav className="mt-4 sm:mt-0 space-x-4 hidden sm:flex items-center">
          <Link href="#services" className="hover:text-yellow-300 transition-colors">Services</Link>
          <Link href="#about" className="hover:text-yellow-300 transition-colors">About</Link>
          <Link href="#contact" className="hover:text-yellow-300 transition-colors">Contact</Link>
          {user && <Profile />}
        </nav>
      </div>
    </header>
  );
}
