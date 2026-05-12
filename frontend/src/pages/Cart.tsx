import { useState } from "react";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaTrash, FaThLarge, FaList, FaPlus, FaMinus, FaShoppingCart } from "react-icons/fa";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();
  const [view, setView] = useState<"grid" | "list">("grid");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="pt-24 md:pt-28 lg:pt-32 px-6 text-center text-gray-500">
        <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
        <p>Your cart is empty.</p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 text-green-600 font-semibold underline hover:text-green-700 transition-colors duration-300"
        >
          <FaShoppingCart /> Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 md:pt-28 lg:pt-32 px-6">
      <h1 className="text-3xl font-bold mb-4 flex items-center gap-2">
        Shopping Cart <span className="text-green-600">({totalItems} items)</span>
      </h1>

      {/* View toggle */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <button
            onClick={() => setView("grid")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 transform ${
              view === "grid"
                ? "bg-green-600 text-white shadow-lg scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-green-500 hover:text-white hover:scale-105"
            }`}
          >
            <FaThLarge /> Grid
          </button>
          <button
            onClick={() => setView("list")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 transform ${
              view === "list"
                ? "bg-blue-600 text-white shadow-lg scale-105"
                : "bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white hover:scale-105"
            }`}
          >
            <FaList /> List
          </button>
        </div>

        {/* Add More / Continue Shopping */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all duration-300"
        >
          <FaShoppingCart /> Add More
        </Link>
      </div>

      {/* Cart items */}
      <div
        className={
          view === "grid"
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "flex flex-col gap-6"
        }
      >
        {cart.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{
              scale: 1.02,
              boxShadow: "0px 12px 25px rgba(0,0,0,0.15)",
              borderColor: "#22c55e",
            }}
            transition={{ duration: 0.3 }}
            className={`border border-gray-200 p-4 rounded-xl shadow-md bg-white transition-all duration-300 ${
              view === "list"
                ? "flex flex-col md:flex-row items-center gap-6 hover:border-green-500"
                : ""
            }`}
          >
            {/* Item Image */}
            <Link
              to={`/plant/${item.id}`}
              className="flex-shrink-0 hover:scale-105 transition-transform duration-300"
            >
              <img
                src={item.image}
                alt={item.name}
                className={`rounded-lg object-cover transition-transform duration-300 ${
                  view === "list" ? "w-full md:w-48 h-48" : "h-48 w-full"
                }`}
              />
            </Link>

            {/* Item Details */}
            <div className={`mt-4 ${view === "list" ? "md:mt-0 md:flex-1" : ""}`}>
              <Link
                to={`/plant/${item.id}`}
                className="hover:underline transition duration-300"
              >
                <h2 className="text-xl font-bold text-gray-800">{item.name}</h2>
              </Link>

              {item.category && (
                <p className="text-gray-500 text-sm mt-1 capitalize">
                  {item.category.replace("-", " ")}
                </p>
              )}

              {item.description && (
                <p className="text-gray-600 mt-2 line-clamp-3">{item.description}</p>
              )}

              <p className="text-green-600 font-semibold mt-2 text-lg">Rs.{item.price}</p>

              {/* Quantity and Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-4">
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300 transition"
                    disabled={item.quantity <= 1}
                  >
                    <FaMinus />
                  </motion.button>

                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
                    className="border w-16 p-2 rounded-lg focus:ring-2 focus:ring-green-400 transition duration-300 text-center"
                  />

                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="bg-gray-200 text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-300 transition"
                  >
                    <FaPlus />
                  </motion.button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition-colors duration-300 ml-auto sm:ml-0"
                >
                  <FaTrash />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Total and actions */}
      <div className="mt-10 mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold">Total: Rs.{total}</h2>
        <div className="flex gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={clearCart}
            className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors duration-300"
          >
            Clear Cart
          </motion.button>
          <Link
            to="/checkout"
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors duration-300"
          >
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}