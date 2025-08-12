"use client";
import { apiData } from "@/api/parts";
import { useEffect, useState } from "react";
export default function Parts(){
    const [data,setData] = useState({});
    useEffect(()=>{
        setData(apiData);
    },[]);
    return(
        <div>
            <h1>{data.articles}</h1>
        </div>
    )
}