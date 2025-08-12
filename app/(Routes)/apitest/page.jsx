"use client";
import { useEffect, useState } from "react";

export default function apitest(){
    const [apidata,setapiData] = useState([]);
    useEffect(()=>{
        const url = "https://jsonplaceholder.typicode.com/posts";
        const fetchData = async ()=>{
            const data = await fetch(url);
            const jsonData = await data.json();
            setapiData(jsonData);
        }

        fetchData();
    },[]);

    useEffect(()=>{
        console.log("Api Data :",apidata);
    },[apidata])
    return(
        <div>
            {apidata.map((obj)=>{
                if(obj.id=1){
                    return(<div key={obj.id}>
                                <h3>Body :{obj.body}</h3>
                                <h4>Title : {obj.title}</h4>
                            </div>)
                }


            })}
        </div>
    )
}