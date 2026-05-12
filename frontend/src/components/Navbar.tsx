// import { useState } from "react";
// import {
//   HiOutlineMenu,
//   HiOutlineX,
//   HiChevronDown,
// } from "react-icons/hi";
// import { Link, NavLink, useLocation } from "react-router-dom";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [catOpen, setCatOpen] = useState(false);
//   const location = useLocation();

//   return (
//     <nav className="bg-white fixed w-full text-black z-50 shadow-md">

//       {/* TOP NAVBAR */}
//       <div className="flex items-center justify-between px-6 py-3">

//         {/* Logo Section */}
//         <NavLink
//           to="/"
//           className="flex flex-col items-center transition duration-300 hover:scale-105"
//         >
//           <img
//             src="/logo.jpeg"
//             alt="logo"
//             className="h-8 w-10 rounded shadow-md hover:shadow-xl transition duration-300"
//           />
//           <h1 className="font-semibold text-sm leading-none hover:drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] transition duration-300">
//             Bela Plants
//           </h1>
//         </NavLink>

//         {/* Desktop Menu */}
//         <ul className="hidden md:flex items-center gap-8 relative right-30 font-bold text-lg">
//           {["Home", "About", "Contact"].map((item) => (
//             <li key={item}>
//               <Link
//                 to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
//                 className="relative hover:text-blue-500 transition-all ease-in-out duration-700

// "
//               >
//                 {item}
//               </Link>
//             </li>
//           ))}

//           <li>
//             {location.pathname === "/login" ? (
//               <Link
//                 to="/signup"
//                 className="hover:text-blue-500 transition duration-700"
//               >
//                 Signup
//               </Link>
//             ) : (
//               <Link
//                 to="/login"
//                 className="hover:text-blue-500 transition duration-00"
//               >
//                 Login
//               </Link>
//             )}
//           </li>
//         </ul>

//         {/* Mobile Menu Button */}
//         <button
//           onClick={() => setOpen(!open)}
//           className="md:hidden text-2xl hover:scale-110 transition duration-300"
//         >
//           {open ? <HiOutlineX /> : <HiOutlineMenu />}
//         </button>
//       </div>

//       {/* ALL CATEGORIES SECTION */}
//       <div className="relative bg-green-500 shadow-inner">

//         {/* Desktop Categories */}
//         <div className="hidden md:flex px-6 py-2">
//           <div className="relative group cursor-pointer">
//             <div className="flex items-center gap-2 bg-blue-500 px-8 py-2 font-extrabold  
//               transition-all duration-700 ease-in-out 
//               hover:bg-blue-600 
//               hover:shadow-xl w-80 text-white 
//               hover:scale-105 
//               hover:drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
//               <HiOutlineMenu />
//               <span>All Categories</span>
//               <HiChevronDown className="relative left-30 text-xl font-extrabold" />
//             </div>

//             <ul className="absolute right-0.1 top-full hidden group-hover:block 
//               bg-white text-green-700 w-80 
//               shadow-2xl py-3 z-50">
              
//               {[
//                 "indoor-plants",
//                 "outdoor-plants",
//                 "flowering-plants",
//                 "seeds",
//                 "pots",
//                 "fertilizers",
//                 "accessories",
//               ].map((cat) => (
//                 <li
//                   key={cat}
//                   className="px-4 py-2 transition duration-300 
//                     hover:bg-green-100 
//                     hover:shadow-md 
//                     hover:pl-6"
//                 >
//                   <Link to={`/category/${cat}`}>
//                     {cat.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>

//         {/* Mobile Section */}
//         {open && (
//           <div className="md:hidden px-6 py-4 space-y-4 bg-green-500 shadow-lg">

//             {/* Categories Button */}
//             <button
//               onClick={() => setCatOpen(!catOpen)}
//               className="flex items-center gap-2 bg-blue-500 px-4 py-2 w-full font-semibold rounded-md
//                 transition-all duration-1000 ease-in-out
//                 hover:bg-blue-600
//                 hover:shadow-lg
//                 hover:scale-105"
//             >
//               <HiOutlineMenu />
//               <span>All Categories</span>
//               <HiChevronDown />
//             </button>

//             {catOpen && (
//               <ul className="space-y-3 bg-green-600 p-4 text-sm rounded-md shadow-inner">
//                 {[
//                   "indoor-plants",
//                   "outdoor-plants",
//                   "flowering-plants",
//                   "seeds",
//                   "pots",
//                   "fertilizers",
//                   "accessories",
//                 ].map((cat) => (
//                   <li
//                     key={cat}
//                     className="transition-all duration-1000 hover:pl-1 hover:text-yellow-200"
//                   >
//                     <Link
//                       to={`/category/${cat}`}
//                       onClick={() => setOpen(false)}
//                     >
//                       {cat.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
//                     </Link>
//                   </li>
//                 ))}
//               </ul>
//             )}

//             {/* Mobile Nav Links */}
//             <ul className="space-y-4 font-semibold">
//               {["Home", "About", "Contact"].map((item) => (
//                 <li key={item}>
//                   <Link
//                     to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
//                     onClick={() => setOpen(false)}
//                     className="block transition-all duration-1000 hover:pl-1 hover:text-yellow-200"
//                   >
//                     {item}
//                   </Link>
//                 </li>
//               ))}

//               <li className="flex items-center gap-2 bg-green-400 px-4 py-2 w-full rounded-md
//                 transition-all duration-1000 ease-in-out
                
//                 hover:shadow-lg
//                 hover:scale-105 text-center justify-center font-bold text-lg">
//                 <Link to="/login" onClick={() => setOpen(false)}>
//                   Login
//                 </Link>
//               </li>
//             </ul>

//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }


import { useState } from "react";
import { HiOutlineMenu, HiOutlineX, HiChevronDown } from "react-icons/hi";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const location = useLocation();
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-white fixed w-full text-black z-50 shadow-md">
      <div className="flex items-center justify-between px-6 py-3">
        <NavLink to="/" className="flex flex-col items-center transition duration-300 hover:scale-105">
          <img src="/logo.jpeg" alt="logo" className="h-8 w-10 rounded shadow-md hover:shadow-xl transition duration-300" />
          <h1 className="font-semibold text-sm leading-none hover:drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] transition duration-300">
            Bela Plants
          </h1>
        </NavLink>

        <ul className="hidden md:flex items-center gap-8 relative right-30 font-bold text-lg">
          {["Home", "About", "Contact"].map((item) => (
            <li key={item}>
              <Link to={item === "Home" ? "/" : `/${item.toLowerCase()}`} className="relative hover:text-blue-500 transition-all ease-in-out duration-700">
                {item}
              </Link>
            </li>
          ))}
          <li>
            {location.pathname === "/login" ? (
              <Link to="/signup" className="hover:text-blue-500 transition duration-700">Signup</Link>
            ) : (
              <Link to="/login" className="hover:text-blue-500 transition duration-700">Login</Link>
            )}
          </li>
          <li>
            <Link to="/cart" className="relative hover:text-green-600 transition duration-300">
              <FaShoppingCart className="text-xl" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </li>
        </ul>

        <button onClick={() => setOpen(!open)} className="md:hidden text-2xl hover:scale-110 transition duration-300">
          {open ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

      <div className="relative bg-green-500 shadow-inner">
        <div className="hidden md:flex px-6 py-2">
          <div className="relative group cursor-pointer">
            <div className="flex items-center gap-2 bg-blue-500 px-8 py-2 font-extrabold transition-all duration-700 ease-in-out hover:bg-blue-600 hover:shadow-xl w-80 text-white hover:scale-105 hover:drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
              <HiOutlineMenu />
              <span>All Categories</span>
              <HiChevronDown className="relative left-30 text-xl font-extrabold" />
            </div>
            <ul className="absolute right-0.1 top-full hidden group-hover:block bg-white text-green-700 w-80 shadow-2xl py-3 z-50">
              {["indoor-plants","outdoor-plants","flowering-plants","seeds","pots","fertilizers","accessories"].map((cat) => (
                <li key={cat} className="px-4 py-2 transition duration-300 hover:bg-green-100 hover:shadow-md hover:pl-6">
                  <Link to={`/category/${cat}`}>{cat.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {open && (
          <div className="md:hidden px-6 py-4 space-y-4 bg-green-500 shadow-lg">
            <button onClick={() => setCatOpen(!catOpen)} className="flex items-center gap-2 bg-blue-500 px-4 py-2 w-full font-semibold rounded-md transition-all duration-1000 ease-in-out hover:bg-blue-600 hover:shadow-lg hover:scale-105">
              <HiOutlineMenu />
              <span>All Categories</span>
              <HiChevronDown />
            </button>

            {catOpen && (
              <ul className="space-y-3 bg-green-600 p-4 text-sm rounded-md shadow-inner">
                {["indoor-plants","outdoor-plants","flowering-plants","seeds","pots","fertilizers","accessories"].map((cat) => (
                  <li key={cat} className="transition-all duration-1000 hover:pl-1 hover:text-yellow-200">
                    <Link to={`/category/${cat}`} onClick={() => setOpen(false)}>
                      {cat.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase())}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            <ul className="space-y-4 font-semibold">
              {["Home","About","Contact"].map((item) => (
                <li key={item}>
                  <Link to={item === "Home" ? "/" : `/${item.toLowerCase()}`} onClick={() => setOpen(false)} className="block transition-all duration-1000 hover:pl-1 hover:text-yellow-200">
                    {item}
                  </Link>
                </li>
              ))}
              <li className="flex items-center gap-2 bg-green-400 px-4 py-2 w-full rounded-md transition-all duration-1000 ease-in-out hover:shadow-lg hover:scale-105 text-center justify-center font-bold text-lg">
                <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
              </li>
              <li className="flex items-center gap-2 bg-green-400 px-4 py-2 w-full rounded-md transition-all duration-1000 ease-in-out hover:shadow-lg hover:scale-105 text-center justify-center font-bold text-lg">
                <Link to="/cart" onClick={() => setOpen(false)} className="relative">
                  Cart
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}


