"use client";
import { supabase } from "@/supabase/supabaseClient";
import { createContext, useContext, useEffect, useState } from "react";

const LoginContext = createContext({
    user : null,
    session : null,
    isloading : true
});

export const LoginProvider = ({children})=>{
    const [user,setUser] = useState(null);
    const [session,setSession] = useState(null);
    const [isloading,setisLoading] = useState(true);

    useEffect(()=>{
        const getSession = async ()=>{
            const {data,error} = await supabase.auth.getSession();
            if(error){
                console.log("Error Occured",error.message);
            }
            setSession(data.session);
            setUser(data.session?.user ?? null);
            setisLoading(false);
        }
            getSession();

        const { data: listener } = supabase.auth.onAuthStateChange(
        (_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
        }
        );

        return () => {
        listener.subscription.unsubscribe();
        };
    },[])
      return (
    <LoginContext.Provider value={{ user, session, isloading }}>
      {children}
    </LoginContext.Provider>
  );
}

export const useLogin = () => useContext(LoginContext);