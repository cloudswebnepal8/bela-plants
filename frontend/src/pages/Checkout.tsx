import { useState } from "react";
import { useCart } from "../context/CartContext";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [paymentMethod, setPaymentMethod] = useState<"cod" | "online">("cod");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInfo.name || !userInfo.email || !userInfo.phone || !userInfo.address) {
      alert("Please fill all the fields.");
      return;
    }
    alert(`Order placed successfully with ${paymentMethod.toUpperCase()}!`);
    clearCart();
    navigate("/");
  };

  return (
    <div className="pt-24 md:pt-28 lg:pt-32 px-6 max-w-5xl mx-auto">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold mb-6 text-center md:text-left"
      >
        Checkout
      </motion.h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* User Information */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 bg-white p-6 rounded-3xl shadow-xl border-2 border-gray-100 mb-10 hover:border-gray-100 transition-all duration-300"
        >
          <h2 className="text-xl font-semibold mb-6">Your Information</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {["name", "email", "phone"].map((field) => (
              <motion.input
                key={field}
                whileFocus={{
                  scale: 1.02,
                  boxShadow: "0 0 12px rgba(34,197,94,0.4)",
                  borderColor: "#22c55e",
                }}
                transition={{ duration: 0.3 }}
                type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                name={field}
                placeholder={field === "name" ? "Full Name" : field === "email" ? "Email Address" : "Phone Number"}
                value={(userInfo as any)[field]}
                onChange={handleChange}
                className="border-2 border-gray-300 p-3 rounded-2xl focus:outline-none focus:ring-0 transition-all duration-300"
                required
              />
            ))}

            <motion.textarea
              whileFocus={{
                scale: 1.02,
                boxShadow: "0 0 12px rgba(34,197,94,0.4)",
                borderColor: "#22c55e",
              }}
              transition={{ duration: 0.3 }}
              name="address"
              placeholder="Delivery Address"
              value={userInfo.address}
              onChange={handleChange}
              className="border-2 border-gray-300 p-3 rounded-2xl focus:outline-none focus:ring-0 transition-all duration-300 resize-none"
              rows={4}
              required
            />

            {/* Payment Option */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">Payment Method</h3>
              <div className="flex flex-col gap-3">
                {["cod", "online"].map((method) => (
                  <label key={method} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      value={method}
                      checked={paymentMethod === method}
                      onChange={() => setPaymentMethod(method as "cod" | "online")}
                      className="accent-green-600"
                    />
                    <span className="capitalize">{method === "cod" ? "Cash on Delivery (COD)" : "Online Payment (Not implemented)"}</span>
                  </label>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(34,197,94,0.5)" }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="bg-green-600 text-white px-6 py-3 rounded-2xl mt-6 hover:bg-green-700 transition-all duration-300 font-semibold"
            >
              Place Order
            </motion.button>
          </form>
        </motion.div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 bg-white p-6 rounded-3xl shadow-xl border-2 border-gray-100 mb-10 hover:border-gray-100 transition-all duration-300 flex flex-col"
        >
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
          <div className="flex flex-col gap-4 max-h-96 overflow-y-auto">
            {cart.map((item) => (
              <motion.div
                key={item.id}
                whileHover={{ scale: 1.02, boxShadow: "0 6px 20px rgba(34,197,94,0.15)" }}
                transition={{ duration: 0.3 }}
                className="flex justify-between items-center border-b border-gray-300 py-2 rounded-xl px-2"
              >
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-semibold text-green-600">Rs.{item.price * item.quantity}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-6 border-t border-gray-300 pt-4 flex justify-between items-center font-bold text-lg">
            <span>Total:</span>
            <span>Rs.{total}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}