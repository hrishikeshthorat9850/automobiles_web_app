"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { supabase } from "@/supabase/supabaseClient";
import Loader from "@/components/Loader";
import { useRouter } from "next/navigation";
import Rating from "@/components/Rating";

export default function ProductCard() {
  const [allProducts, setAllProducts] = useState([]);
  const [loading,setLoading] = useState(false);
  const router = useRouter();

  const handleClickCart = () => {
    console.log("Cart button clicked");
  };

  const handleRatingChange = (value) => {
    console.log("Selected rating:", value);
  };

  useEffect(() => {
    setLoading(true);
    const getData = async () => {
      try {
        const { data, error } = await supabase.from("products").select("*");
        if (error) {
          console.log(error.message);
        } else {
          setAllProducts(data);
          setLoading(false);
          console.log(data);
        }
      } catch (err) {
        console.log(err);
      }
    };

    getData();
  }, []);

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="flex flex-wrap gap-8 justify-center p-8 bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 min-h-screen">
          {allProducts.map((product) => (
            <div
              key={product.id}
              className="backdrop-blur-md bg-white/30 border border-white/20 shadow-xl rounded-2xl w-[320px] p-5 hover:scale-105 transform transition duration-300 cursor-pointer"
              onClick={() => router.push(`/explore/${product.id}`)}
            >
              <div className="flex flex-col items-center">
                <div style={{ width: 200, height: 200, overflow: "hidden" }}>
                  <Image
                    className="rounded-xl mb-4"
                    src={product.image_url ? product.image_url.trim() : ""}
                    alt={product.name}
                    width={200}
                    height={200}
                    objectFit="cover"
                  />
                </div>
                <h6 className="text-lg font-semibold text-gray-800 dark:text-white text-center">
                  {product.name}
                </h6>
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Grade: {product.grade} — {product.quantity}
                </span>

                {/* <div className="flex items-center gap-1 mt-2 mb-2">
                  {[1, 2, 3, 4, 5].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < 4 ? "text-yellow-300" : "text-gray-300"
                      }`}
                      fill="currentColor"
                      viewBox="0 0 22 20"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                    </svg>
                  ))}
                </div> */}
                <Rating totalStars={5} initialRating={3} onChange={handleRatingChange} />
                <div className="flex items-center justify-between w-full mt-3">
                  <span className="text-xl font-bold text-gray-900 dark:text-white">
                    ₹{product.price}
                  </span>
                  <button
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
                    onClick={(event) => {
                      event.stopPropagation(); // prevent card click navigation
                      handleClickCart();
                    }}
                  >
                    Add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
