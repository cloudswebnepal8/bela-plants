import { useParams, Link } from "react-router-dom";
import { plants } from "../data/plants";
import { useState } from "react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import { FaThLarge, FaList, FaShoppingCart, FaSort } from "react-icons/fa";

export default function Categories() {
  const { category } = useParams();
  const { addToCart } = useCart();

  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState("default");

  let filtered = category
    ? plants.filter((p) => p.category === category)
    : plants;

  if (sort === "price-low")
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === "price-high")
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === "name")
    filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="pt-32 px-6">

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex gap-2">
          <button
            onClick={() => setView("grid")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300
              ${view === "grid" ? "bg-green-600 text-white shadow-lg" : "bg-gray-200 text-gray-700 hover:bg-green-500 hover:text-white"}`}
          >
            <FaThLarge /> Grid
          </button>
          <button
            onClick={() => setView("list")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300
              ${view === "list" ? "bg-blue-600 text-white shadow-lg" : "bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white"}`}
          >
            <FaList /> List
          </button>
        </div>

        <div className="flex items-center gap-2">
          <FaSort className="text-gray-500" />
          <select
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-green-400 transition"
          >
            <option value="default">Sort</option>
            <option value="price-low">Price Low</option>
            <option value="price-high">Price High</option>
            <option value="name">Name</option>
          </select>
        </div>
      </div>

      {/* Products */}
      <div className={view === "grid" ? "grid grid-cols-1 md:grid-cols-3 gap-6" : "flex flex-col gap-6"}>
        {filtered.map((plant) => (
          <motion.div
            key={plant.id}
            whileHover={{ scale: 1.02, boxShadow: "0px 15px 25px rgba(0,0,0,0.2)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`border border-gray-200 rounded-2xl p-4 shadow-md bg-white hover:shadow-xl transition-shadow duration-300
              ${view === "list" ? "flex flex-col md:flex-row items-center gap-4" : ""}`}
          >
            <Link to={`/plant/${plant.id}`} className="group flex-shrink-0">
              <motion.img
                src={plant.image}
                alt={plant.name}
                className={`rounded-xl object-cover transition-transform duration-500 group-hover:scale-105
                  ${view === "list" ? "w-full md:w-64 h-64" : "h-56 w-full"}`}
              />
            </Link>

            <div className={`mt-4 ${view === "list" ? "md:mt-0 md:flex-1" : ""}`}>
              <Link to={`/plant/${plant.id}`} className="group">
                <h2 className="text-xl font-bold group-hover:text-green-600 transition-colors duration-300">{plant.name}</h2>
              </Link>

              <p className="text-gray-500 mt-2 line-clamp-3">{plant.description}</p>
              <p className="text-green-600 font-bold mt-2 text-lg">Rs.{plant.price}</p>

              <div className="flex gap-2 mt-4 items-center">
                <input
                  type="number"
                  min="1"
                  defaultValue="1"
                  id={`qty-${plant.id}`}
                  className="border w-16 p-2 rounded-lg focus:ring-2 focus:ring-green-400 transition"
                />
                <button
                  onClick={() => {
                    const qty = Number(
                      (document.getElementById(`qty-${plant.id}`) as HTMLInputElement).value
                    );
                    addToCart(plant, qty);
                  }}
                  className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-300"
                >
                  <FaShoppingCart /> Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}