// export default function About() {
//   return (
//     <section className="relative bg-gradient-to-br from-green-100 via-green-200 to-emerald-100 px-6 py-25 md:py-35 lg:py-40 overflow-hidden ">

//       {/* Decorative blurred blobs */}
//       <div className="absolute top-10 left-10 w-40 h-40 bg-green-300 rounded-full blur-3xl opacity-40" />
//       <div className="absolute bottom-10 right-10 w-52 h-52 bg-emerald-300 rounded-full blur-3xl opacity-40" />

//       {/* Main card */}
//       <div
//         className="
//           relative max-w-4xl mx-auto rounded-2xl p-10
//           bg-white/70 backdrop-blur-xl
//           shadow-xl border border-white/50
//           transition-all duration-700
//           hover:shadow-2xl hover:-translate-y-2
//         "
//       >
//         {/* Title */}
//         <h2
//           className="
//             text-4xl font-extrabold text-center mb-8
//             bg-gradient-to-r from-green-600 to-emerald-600
//             bg-clip-text text-transparent
//             transition-all duration-500
//             hover:tracking-wider
//           "
//         >
//           About Bela Plants
//         </h2>

//         {/* Text */}
//         <p
//           className="
//             text-gray-700 leading-relaxed text-justify mb-4
//             transition-all duration-500
//             hover:text-gray-900 hover:drop-shadow-sm
//           "
//         >
//           Bela Plants is dedicated to bringing nature closer to your everyday life.
//           We provide high-quality plants and greenery solutions that help create
//           healthier, fresher, and more beautiful environments.
//         </p>

//         <p
//           className="
//             text-gray-700 leading-relaxed text-justify mb-10
//             transition-all duration-500
//             hover:text-gray-900 hover:drop-shadow-sm
//           "
//         >
//           Whether you are decorating your home, improving your workspace, or
//           starting your gardening journey, Bela Plants offers carefully selected
//           plants that are easy to maintain and long-lasting.
//         </p>

//         {/* Cards */}
//         <div className="grid md:grid-cols-2 gap-8">
          
//           <div
//             className="
//               group rounded-xl p-6 bg-gradient-to-br from-green-50 to-green-100
//               border border-green-200
//               transition-all duration-500
//               hover:shadow-xl hover:-translate-y-2
//             "
//           >
//             <h3
//               className="
//                 text-xl font-bold text-green-700 mb-3
//                 transition-colors duration-300
//                 group-hover:text-green-800
//               "
//             >
//               🌱 Our Mission
//             </h3>
//             <p className="text-gray-600 transition-colors duration-300 group-hover:text-gray-800">
//               To promote a greener lifestyle by providing sustainable,
//               affordable, and healthy plants for everyone.
//             </p>
//           </div>

//           <div
//             className="
//               group rounded-xl p-6 bg-gradient-to-br from-emerald-50 to-emerald-100
//               border border-emerald-200
//               transition-all duration-500
//               hover:shadow-xl hover:-translate-y-2
//             "
//           >
//             <h3
//               className="
//                 text-xl font-bold text-emerald-700 mb-3
//                 transition-colors duration-300
//                 group-hover:text-emerald-800
//               "
//             >
//               🌿 Why Choose Us
//             </h3>
//             <p className="text-gray-600 transition-colors duration-300 group-hover:text-gray-800">
//               We focus on quality, care, and customer satisfaction, ensuring
//               every plant is nurtured before reaching your home.
//             </p>
//           </div>
//         </div>

//         {/* Values */}
//         <div className="mt-12">
//           <h3 className="text-2xl font-bold text-green-700 mb-4">
//             Our Values
//           </h3>

//           <ul className="space-y-3">
//             {[
//               "Sustainability & eco-friendly practices",
//               "Customer-first approach",
//               "Quality & plant health",
//               "Love for nature & greenery",
//             ].map((item, i) => (
//               <li
//                 key={i}
//                 className="
//                   text-gray-700 flex items-center gap-2
//                   transition-all duration-300
//                   hover:text-green-700 hover:translate-x-2
//                 "
//               >
//                 <span className="text-green-500">✔</span>
//                 {item}
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </section>
//   );
// }


import { FaLeaf, FaSeedling, FaTree, FaWater, FaHands } from "react-icons/fa";

const services = [
  { title: "Indoor Plants", icon: <FaLeaf size={24} />, desc: "Beautify your indoor space with fresh and low-maintenance plants." },
  { title: "Outdoor Plants", icon: <FaTree size={24} />, desc: "Enhance your garden or balcony with vibrant outdoor plants." },
  { title: "Pots & Planters", icon: <FaWater size={24} />, desc: "Stylish and durable pots to house your plants." },
  { title: "Fertilizers", icon: <FaHands size={24} />, desc: "Keep your plants healthy with eco-friendly fertilizers." },
  { title: "Accessories", icon: <FaSeedling size={24} />, desc: "Garden tools and accessories to maintain your greenery." },
];

export default function About() {
  return (
    <section className="relative bg-gradient-to-br from-green-100 via-green-200 to-emerald-100 px-6 py-25 md:py-35 lg:py-40 overflow-hidden">

      {/* Decorative blurred blobs */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-green-300 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-10 right-10 w-52 h-52 bg-emerald-300 rounded-full blur-3xl opacity-40" />

      {/* Main card */}
      <div
        className="
          relative max-w-6xl mx-auto rounded-2xl p-10
          bg-white/80 backdrop-blur-xl
          shadow-xl border border-white/50
          transition-all duration-700
          hover:shadow-2xl hover:-translate-y-2
        "
      >
        {/* Title */}
        <h2
          className="
            text-4xl font-extrabold text-center mb-8
            bg-gradient-to-r from-green-600 to-emerald-600
            bg-clip-text text-transparent
            transition-all duration-700
            hover:tracking-wider
            hover:[text-shadow:0_0_20px_rgba(34,197,94,0.7)]
          "
        >
          About Bela Plants
        </h2>

        {/* Description */}
        <p
          className="
            text-gray-700 leading-relaxed text-justify mb-4
            transition-all duration-700
            hover:text-gray-900 hover:drop-shadow-sm
          "
        >
          Bela Plants is dedicated to bringing nature closer to your everyday life.
          We provide high-quality plants and greenery solutions that help create
          healthier, fresher, and more beautiful environments.
        </p>

        <p
          className="
            text-gray-700 leading-relaxed text-justify mb-10
            transition-all duration-700
            hover:text-gray-900 hover:drop-shadow-sm
          "
        >
          Whether you are decorating your home, improving your workspace, or
          starting your gardening journey, Bela Plants offers carefully selected
          plants that are easy to maintain and long-lasting.
        </p>

        {/* Core Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div
            className="
              group rounded-xl p-6 bg-gradient-to-br from-green-50 to-green-100
              border border-green-200
              transition-all duration-700
              hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02]
            "
          >
            <h3
              className="
                text-xl font-bold text-green-700 mb-3
                transition-all duration-700
                group-hover:text-green-800
                group-hover:drop-shadow-md
              "
            >
              🌱 Our Mission
            </h3>
            <p className="text-gray-600 transition-all duration-700 group-hover:text-gray-800">
              To promote a greener lifestyle by providing sustainable,
              affordable, and healthy plants for everyone.
            </p>
          </div>

          <div
            className="
              group rounded-xl p-6 bg-gradient-to-br from-emerald-50 to-emerald-100
              border border-emerald-200
              transition-all duration-700
              hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02]
            "
          >
            <h3
              className="
                text-xl font-bold text-emerald-700 mb-3
                transition-all duration-700
                group-hover:text-emerald-800
                group-hover:drop-shadow-md
              "
            >
              🌿 Why Choose Us
            </h3>
            <p className="text-gray-600 transition-all duration-700 group-hover:text-gray-800">
              We focus on quality, care, and customer satisfaction, ensuring
              every plant is nurtured before reaching your home.
            </p>
          </div>
        </div>

        {/* Services Section */}
        <h3 className="text-3xl font-bold text-green-700 mb-6 text-center
                       transition-all duration-700
                       hover:[text-shadow:0_0_20px_rgba(34,197,94,0.7)]">
          Our Services
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="
                group flex flex-col items-center p-6 bg-white rounded-xl shadow-md
                border border-gray-100
                transition-all duration-700
                hover:shadow-2xl hover:-translate-y-3 hover:scale-[1.03]
              "
            >
              <div
                className="
                  text-green-600 mb-4 transition-all duration-700
                  group-hover:text-green-700
                  group-hover:scale-110
                  group-hover:rotate-[10deg]
                  group-hover:drop-shadow-lg
                "
              >
                {service.icon}
              </div>
              <h4 className="font-semibold text-lg text-gray-800 mb-2
                             transition-all duration-700
                             group-hover:text-green-700
                             group-hover:tracking-wider
                             group-hover:drop-shadow-md">
                {service.title}
              </h4>
              <p className="text-gray-600 text-center transition-all duration-700
                            group-hover:text-gray-800">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-green-700 mb-4">
            Our Values
          </h3>

          <ul className="space-y-3">
            {[
              "Sustainability & eco-friendly practices",
              "Customer-first approach",
              "Quality & plant health",
              "Love for nature & greenery",
            ].map((item, i) => (
              <li
                key={i}
                className="
                  text-gray-700 flex items-center gap-2
                  transition-all duration-700
                  hover:text-green-700 hover:translate-x-2
                "
              >
                <span className="text-green-500">✔</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}
