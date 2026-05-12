// import { useState } from "react";
// import API from "../api";
// import { useNavigate } from "react-router-dom"; // optional if using react-router

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate(); // for redirecting to signup page

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       const res = await API.post("/auth/login", { email, password });
//       localStorage.setItem("token", res.data.token);
//       alert("Logged in");
//       // navigate to dashboard or home page after login
//       navigate("/dashboard");
//     } catch (error: any) {
//       alert(error.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-md mt-25 bg-white rounded-2xl shadow-lg p-8 space-y-6"
//       >
//         <h1 className="text-2xl font-semibold text-gray-800 text-center">
//           Login
//         </h1>

//         <div className="space-y-2">
//           <label className="block text-sm font-medium text-gray-600">
//             Email
//           </label>
//           <input
//             type="email"
//             placeholder="you@example.com"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700
//                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             required
//           />
//         </div>

//         <div className="space-y-2">
//           <label className="block text-sm font-medium text-gray-600">
//             Password
//           </label>
//           <input
//             type="password"
//             placeholder="••••••••"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700
//                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             required
//           />
//         </div>

//         <button
//           type="submit"
//           className="w-full rounded-lg bg-blue-600 py-2.5 text-white font-medium
//                      hover:bg-blue-700 transition-colors duration-200
//                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
//         >
//           Login
//         </button>

//         {/* New Sign up link */}
//         <p className="text-center text-sm text-gray-600">
//           Don’t have an account?{" "}
//           <button
//             type="button"
//             onClick={() => navigate("/signup")} // redirect to signup page
//             className="text-blue-600 hover:underline font-medium"
//           >
//             Sign up
//           </button>
//         </p>
//       </form>
//     </div>
//   );
// };

// export default Login;


import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      alert("Logged in");
      navigate("/dashboard");
    } catch (error: any) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-gray-100 via-blue-50 to-gray-200 
                    px-4 transition-all duration-700">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md mt-25 bg-white/90 backdrop-blur-md
                   rounded-2xl shadow-xl p-8 space-y-6
                   transition-all duration-700
                   hover:shadow-2xl hover:scale-[1.02]
                   animate-[fadeIn_0.8s_ease-in-out]"
      >
        {/* Heading */}
        <h1
          className="text-3xl font-bold text-gray-800 text-center
                     transition-all duration-700
                     hover:text-blue-600
                     hover:[text-shadow:0_0_15px_rgba(37,99,235,0.6)]"
        >
          Login
        </h1>

        {/* Email */}
        <div className="space-y-2 transition-all duration-700">
          <label className="block text-sm font-medium text-gray-600
                            transition-all duration-700
                            hover:text-blue-600">
            Email
          </label>

          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2 
                       text-gray-700 bg-white
                       transition-all duration-700
                       focus:outline-none 
                       focus:ring-2 focus:ring-blue-500 
                       focus:border-transparent
                       focus:shadow-[0_0_15px_rgba(37,99,235,0.4)]
                       hover:shadow-md hover:scale-[1.02]"
          />
        </div>

        {/* Password */}
        <div className="space-y-2 transition-all duration-700">
          <label className="block text-sm font-medium text-gray-600
                            transition-all duration-700
                            hover:text-blue-600">
            Password
          </label>

          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2 
                       text-gray-700 bg-white
                       transition-all duration-700
                       focus:outline-none 
                       focus:ring-2 focus:ring-blue-500 
                       focus:border-transparent
                       focus:shadow-[0_0_15px_rgba(37,99,235,0.4)]
                       hover:shadow-md hover:scale-[1.02]"
          />
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2.5 text-white font-semibold
                     transition-all duration-700
                     hover:bg-blue-700
                     hover:scale-105
                     hover:shadow-[0_0_25px_rgba(37,99,235,0.7)]
                     hover:[text-shadow:0_0_10px_rgba(255,255,255,0.8)]
                     active:scale-95
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Login
        </button>

        {/* Signup Link */}
        <p className="text-center text-sm text-gray-600 transition-all duration-700">
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="text-blue-600 font-medium
                       transition-all duration-700
                       hover:text-blue-800
                       hover:underline
                       hover:[text-shadow:0_0_10px_rgba(37,99,235,0.6)]
                       hover:scale-105"
          >
            Sign up
          </button>
        </p>

      </form>

      {/* Animation Keyframe */}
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

export default Login;
