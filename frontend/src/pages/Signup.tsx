// import { useState } from "react";
// import { Link } from "react-router-dom"; 
// import API from "../api";

// const Signup = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setLoading(true);
//     try {
//       await API.post("/auth/signup", { email, password });
//       alert("Signup successful");
//       setEmail("");
//       setPassword("");
//     } catch (error: any) {
//       alert(error.response?.data?.message || "Signup failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
//       >
//         <h2 className="text-2xl font-semibold mb-6 text-center">Sign Up</h2>
//         <div className="mb-4">
//           <label htmlFor="email" className="block text-sm font-medium mb-1">
//             Email
//           </label>
//           <input
//             id="email"
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           />
//         </div>
//         <div className="mb-6">
//           <label htmlFor="password" className="block text-sm font-medium mb-1">
//             Password
//           </label>
//           <input
//             id="password"
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//           />
//         </div>
//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
//         >
//           {loading ? "Signing Up..." : "Sign Up"}
//         </button>
//         <p className="mt-4 text-center text-sm text-gray-600">
//           Already have an account?{" "}
//           <Link to="/login" className="text-blue-600 hover:underline">
//             Log In
//           </Link>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Signup;


import { useState } from "react";
import { Link } from "react-router-dom";
import API from "../api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await API.post("/auth/signup", { email, password });

      toast.success("🎉 Signup successful!", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });

      setEmail("");
      setPassword("");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "❌ Signup failed", {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen 
                    bg-gradient-to-br from-gray-100 via-blue-50 to-gray-200
                    transition-all duration-700 px-4">

      <form
        onSubmit={handleSubmit}
        className="bg-white/90 backdrop-blur-md p-8 rounded-2xl 
                   shadow-xl w-full max-w-md md:mt-32
                   transition-all duration-700
                   hover:shadow-2xl hover:scale-[1.02]
                   animate-[fadeIn_0.8s_ease-in-out]"
      >
        {/* Heading */}
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800
                       transition-all duration-700
                       hover:text-blue-600
                       hover:[text-shadow:0_0_15px_rgba(37,99,235,0.6)]">
          Sign Up
        </h2>

        {/* Email */}
        <div className="mb-5 transition-all duration-700">
          <label className="block text-sm font-medium mb-2 text-gray-600
                            transition-all duration-700 hover:text-blue-600">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-lg text-gray-700
                       transition-all duration-700
                       focus:outline-none focus:ring-2 focus:ring-blue-500
                       focus:shadow-[0_0_15px_rgba(37,99,235,0.4)]
                       hover:shadow-md hover:scale-[1.02]"
          />
        </div>

        {/* Password */}
        <div className="mb-6 transition-all duration-700">
          <label className="block text-sm font-medium mb-2 text-gray-600
                            transition-all duration-700 hover:text-blue-600">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-lg text-gray-700
                       transition-all duration-700
                       focus:outline-none focus:ring-2 focus:ring-blue-500
                       focus:shadow-[0_0_15px_rgba(37,99,235,0.4)]
                       hover:shadow-md hover:scale-[1.02]"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold
                     transition-all duration-700
                     hover:bg-blue-700
                     hover:scale-105
                     hover:shadow-[0_0_25px_rgba(37,99,235,0.7)]
                     hover:[text-shadow:0_0_10px_rgba(255,255,255,0.8)]
                     active:scale-95
                     disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Signing Up..." : "Sign Up"}
        </button>

        {/* Login Link */}
        <p className="mt-5 text-center text-sm text-gray-600 transition-all duration-700">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-medium
                       transition-all duration-700
                       hover:text-blue-800
                       hover:underline
                       hover:[text-shadow:0_0_10px_rgba(37,99,235,0.6)]
                       hover:scale-105"
          >
            Log In
          </Link>
        </p>
      </form>

      {/* Toast Container */}
      <ToastContainer />

      {/* Fade Animation */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

    </div>
  );
};

export default Signup;
