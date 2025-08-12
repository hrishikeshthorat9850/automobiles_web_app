"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/supabase/supabaseClient";
import Image from "next/image";
import Loader from "@/components/Loader";
export default function FullProductPage() {
    const params = useParams();
    const {id} = params;
    const [viewproduct,setviewProduct] = useState(null);
    const [loading,setLoading] = useState(false);
    const [error,setError] = useState(null);
    useEffect(()=>{
        const getProduct = async ()=>{
            setLoading(true);
            const {data,error} = await supabase
                .from("products")
                .select("*")
                .eq("id",id)
                .single()
            if(!error){
                setviewProduct(data);
                setLoading(false);
            }else{
                setError(error);
            }
        }
        getProduct();
    },[id])
  return (
    !loading && viewproduct ? (
    <div className="max-w-6xl mx-auto p-6">
      {/* Product Main Section */}
      <div className="flex flex-col md:flex-row gap-10">
        {/* Image Gallery */}
        <div className="flex flex-col md:w-1/2">
          <Image
            key={viewproduct.id}
            src={viewproduct.image_url || null}
            alt="productimage"
            className="rounded-lg shadow-lg object-cover w-full h-96"
            height={450}
            width={350}
          />
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-4">{viewproduct.name}</h1>
            <p className="text-2xl font-semibold text-blue-600 mb-4">
              ${viewproduct.price}
            </p>
            <p className="text-gray-700 mb-6">{viewproduct.grade}</p>
          </div>

          <button
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            onClick={() => alert("Added to cart!")}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
    ) : <Loader />
  );
}
