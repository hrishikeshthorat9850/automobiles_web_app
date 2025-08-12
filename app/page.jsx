"use client";
import Sidebar from "../components/navbar";
import Login from "../components/Login";
import { useLogin } from "./context/LoginContext";
import HomePage from "@/components/Home";
export default function Home() {
  const { user } = useLogin();

  if (!user) {
    return <Login />;
  }

  return (
    <div className="">
      <HomePage /> 
      <Sidebar />
    </div>
  );
}
