"use client";

import { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";

export default function Cart() {
  // Sample initial cart data (you can replace with props or context)
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "Brake Pad Set", price: 49.99, quantity: 2 },
    { id: 2, name: "Oil Filter", price: 15.5, quantity: 1 },
  ]);

  // Increase quantity
  const increaseQty = (id) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(1, item.quantity - 1) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove item completely
  const removeItem = (id) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0)
    return <p className="p-4 text-center text-gray-600">Your cart is empty.</p>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4"><FaShoppingCart size={50} />Cart</h2>
      <ul>
        {cartItems.map(({ id, name, price, quantity }) => (
          <li
            key={id}
            className="flex justify-between items-center py-3 border-b"
          >
            <div>
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-gray-600">
                Price: ₹{price.toFixed(2)}
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => decreaseQty(id)}
                className="px-2 py-1 bg-gray-200 rounded"
              >
                -
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => increaseQty(id)}
                className="px-2 py-1 bg-gray-200 rounded"
              >
                +
              </button>
              <button
                onClick={() => removeItem(id)}
                className="ml-4 text-red-600 hover:text-red-800 font-bold"
                aria-label={`Remove ${name} from cart`}
              >
                &times;
              </button>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-between items-center font-bold text-lg">
        <span>Total:</span>
        <span>₹{totalPrice.toFixed(2)}</span>
      </div>
      <button
        className="mt-6 w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
        onClick={() => alert("Proceeding to checkout!")}
      >
        Checkout
      </button>
    </div>
  );
}
