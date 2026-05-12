// import Slider from "../components/Slider";
// import About from "./About";
// import Contact from "./Contact";
// import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

// export default function Home() {
//   return (
//     <div className="w-full">
//       <div className="flex flex-col md:flex-row min-h-screen">
        
//         {/* left contents */}
//         <div className="w-full md:w-1/2 flex flex-col justify-center mt-10 px-5 py-12">

//           {/* Animated heading */}
//           <h2 className="
//             font-bold text-xl md:text-3xl text-green-500
//             transition-all duration-500 ease-in-out
//             hover:text-green-600 hover:shadow-green-300
//             hover:drop-shadow-lg hover:-translate-y-1 text-center cursor-pointer
//           ">
//             Welcome to Bela Plants  
//           </h2>

//           {/* Paragraph animation */}
//           <p className="
//             text-sm md:text-xl text-gray-700 text-justify mt-4 ml-2
//             transition-all duration-500 ease-in-out
//             hover:text-gray-900 hover:drop-shadow-md
//           ">
//             Discover beautiful indoor and outdoor plants that brings life,
//             freshness and calm to your spaces and environment. Each plant is
//             carefully nurtured to thrive in your home to enhance natural beauty.
//           </p>

//           {/* Social icons */}
//           <div className="flex gap-5 mt-6 mr-40 items-center justify-center">
            
//             <a
//               href="https://www.facebook.com/belaplants"
//               target="_blank"
//               className="
//                 p-3 rounded-full bg-blue-500 text-white
//                 transition-all duration-300
//                 hover:bg-blue-600 hover:scale-110 hover:shadow-lg
//               "
//             >
//               <FaFacebookF size={18} />
//             </a>

//             <a
//               href="https://www.instagram.com/belaplants"
//               target="_blank"
//               className="
//                 p-3 rounded-full bg-gradient-to-tr from-pink-500 to-orange-500 text-white
//                 transition-all duration-300
//                 hover:scale-110 hover:shadow-lg
//               "
//             >
//               <FaInstagram size={18} />
//             </a>

//             <a
//               href="https://www.tiktok.com/@belaplants"
//               target="_blank"
//               className="
//                 p-3 rounded-full bg-black text-white
//                 transition-all duration-300
//                 hover:bg-gray-800 hover:scale-110 hover:shadow-lg
//               "
//             >
//               <FaTiktok size={18} />
//             </a>

//           </div>
//         </div>

//         {/* right contents image slider */}
//         <div className="w-full md:w-1/2 p-4">
//           <Slider />
//         </div>
//       </div>

//       <About />
//       <Contact />
//     </div>
//   );
// }


import Slider from "../components/Slider";
import About from "./About";
import Contact from "./Contact";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Home() {
  return (
    <div className="w-full">

      <div className="flex flex-col md:flex-row min-h-screen pt-10">

        {/* LEFT CONTENT */}
        <div className="w-full md:w-1/2 flex flex-col justify-center mt-10 px-5 py-12">

          {/* Animated Heading */}
          <h2
            className="
              font-bold text-xl md:text-4xl text-green-500 text-center cursor-pointer
              transition-all duration-500 ease-in-out
              hover:text-green-600
                hover:[text-shadow:0_0_10px_rgba(34,150,0,0.6)]

              hover:-translate-y-2
              animate-[fadeIn_1.2s_ease-in-out]
            "
          >
            <span className="bg-gradient-to-r from-green-500 to-emerald-700 bg-clip-text text-transparent
              hover:drop-shadow-[0_0_20px_rgba(34,197,94,0.8)] transition duration-500">
              Welcome to Bela Plants
            </span>
          </h2>

          {/* Paragraph */}
          <p
            className="
              text-sm md:text-xl text-gray-700 text-justify mt-6 ml-2
              transition-all duration-500 ease-in-out
              hover:text-gray-900
              hover:drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]
              hover:scale-[1.02]
              animate-[fadeIn_1.5s_ease-in-out]
            "
          >
            Discover beautiful indoor and outdoor plants that brings life,
            freshness and calm to your spaces and environment. Each plant is
            carefully nurtured to thrive in your home to enhance natural beauty.
          </p>

          {/* Social Icons */}
          <div className="flex gap-6 mt-8 mr-40 items-center justify-center">

            {/* Facebook */}
            <a
              href="https://www.facebook.com/belaplants"
              target="_blank"
              rel="noopener noreferrer"
              className="
                p-4 rounded-full bg-blue-500 text-white
                transition-all duration-300
                hover:bg-blue-600
                hover:scale-125
                hover:rotate-6
                hover:shadow-[0_0_20px_rgba(59,130,246,0.8)]
                hover:drop-shadow-lg
                active:scale-95
              "
            >
              <FaFacebookF size={18} />
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/belaplants"
              target="_blank"
              rel="noopener noreferrer"
              className="
                p-4 rounded-full
                bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 text-white
                transition-all duration-500
                hover:scale-125
                hover:-rotate-6
                hover:shadow-[0_0_25px_rgba(236,72,153,0.8)]
                hover:brightness-110
                active:scale-95
              "
            >
              <FaInstagram size={18} />
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@belaplants"
              target="_blank"
              rel="noopener noreferrer"
              className="
                p-4 rounded-full bg-black text-white
                transition-all duration-300
                hover:bg-gray-900
                hover:scale-125
                hover:shadow-[0_0_20px_rgba(0,0,0,0.9)]
                hover:animate-pulse
                active:scale-95
              "
            >
              <FaTiktok size={18} />
            </a>

          </div>

        </div>

        {/* RIGHT CONTENT - SLIDER */}
        <div
          className="
            w-full md:w-1/2 p-4
            transition-all duration-500
            hover:drop-shadow-[0_10px_25px_rgba(0,0,0,0.3)]
            animate-[fadeIn_2s_ease-in-out]
          "
        >
          <Slider />
        </div>

      </div>

      <About />
      <Contact />

      {/* Custom Animation Keyframes */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

    </div>
  );
}
