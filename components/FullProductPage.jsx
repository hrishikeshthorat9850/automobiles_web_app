"use client";

import { useState } from "react";

const productData = {
  id: "123",
  name: "Brake Pad Set",
  price: 49.99,
  description:
    "High-quality brake pads for your vehicle. Durable, reliable, and tested for safety.",
  images: [
    "https://randomuser.me/api/portraits/men/1.jpg",
    "https://randomuser.me/api/portraits/men/10.jpg",
    "https://randomuser.me/api/portraits/men/20.jpg",
  ],
  reviews: [
    {
      id: 1,
      user: "Alice",
      rating: 5,
      comment: "Excellent quality and fit perfectly!",
    },
    {
      id: 2,
      user: "Bob",
      rating: 4,
      comment: "Good value for the price.",
    },
  ],
  relatedProducts: [
    {
      id: "124",
      name: "Brake Disc",
      price: 79.99,
      image: "https://randomuser.me/api/portraits/men/12.jpg",
    },
    {
      id: "125",
      name: "Brake Fluid",
      price: 15.99,
      image: "https://randomuser.me/api/portraits/men/30.jpg",
    },
  ],
};

export default function FullProductPage() {
  const [selectedImage, setSelectedImage] = useState(productData.images[0]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Product Main Section */}
      <div className="flex flex-col md:flex-row gap-10">
        {/* Image Gallery */}
        <div className="flex flex-col md:w-1/2">
          <img
            src={selectedImage}
            alt={productData.name}
            className="rounded-lg shadow-lg object-cover w-full h-96"
          />
          <div className="flex gap-4 mt-4">
            {productData.images.map((img) => (
              <img
                key={img}
                src={img}
                alt={productData.name}
                className={`w-20 h-20 rounded-md cursor-pointer border-2 ${
                  img === selectedImage
                    ? "border-blue-600"
                    : "border-transparent"
                }`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="md:w-1/2 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-4">{productData.name}</h1>
            <p className="text-2xl font-semibold text-blue-600 mb-4">
              ${productData.price.toFixed(2)}
            </p>
            <p className="text-gray-700 mb-6">{productData.description}</p>
          </div>

          <button
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
            onClick={() => alert("Added to cart!")}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">Customer Reviews</h2>
        {productData.reviews.length === 0 && (
          <p className="text-gray-500">No reviews yet.</p>
        )}
        {productData.reviews.map(({ id, user, rating, comment }) => (
          <div
            key={id}
            className="border-b border-gray-300 py-4 last:border-b-0"
          >
            <p className="font-semibold">{user}</p>
            <p>{"⭐".repeat(rating)}</p>
            <p className="text-gray-700">{comment}</p>
          </div>
        ))}
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-semibold mb-6">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {productData.relatedProducts.map(({ id, name, price, image }) => (
            <div
              key={id}
              className="border rounded-lg p-4 hover:shadow-lg transition cursor-pointer"
              onClick={() => alert(`Go to product ${name}`)}
            >
              <img
                src={image}
                alt={name}
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h3 className="text-lg font-semibold">{name}</h3>
              <p className="text-blue-600 font-semibold">${price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
