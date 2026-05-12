// export default function Contact() {
//   return (

//     <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-600 px-4 flex items-center justify-center">
//       <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8 mt-25 md:mt-36 mb-10">
//         <h2 className="text-3xl font-extrabold text-green-700 text-center mb-2">Contact Us</h2>
//         <p className="text-gray-500 text-center mb-2">We'd like to hear from you.Please fill out the form below.</p>

//         <form className="space-y-7">
//           <input type="text" placeholder="Full Name" className="w-full rounded-lg border border-gray-300 py-3 px-4 text-gray-700 transition duration-500 hover:border-green-400 cursor-pointer" />
//           <input type="email" placeholder="Email Address" className="w-full rounded-lg border border-gray-300 py-3 px-4 text-gray-700 transition duration-500 hover:border-green-400 cursor-pointer"/>
//           <input type="tel" placeholder="Phone Number" className="w-full rounded-lg border border-gray-300 py-3 px-4 text-gray-700 transition duration-500 hover:border-green-400 cursor-pointer"/>
//           <input type="text" placeholder="Address" className="w-full rounded-lg border border-gray-300 py-3 px-4 text-gray-700 transition duration-500 hover:border-green-400 cursor-pointer"/>

//           <textarea rows={3} cols={40} placeholder="Your Message" className="w-full rounded-lg border border-gray-300 py-3 px-4 text-gray-700 transition duration-500 hover:border-green-400 cursor-pointer"/>

//           <button type="submit" className="w-full bg-green-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-500 shadow:md hover:shadow-lg">Send Message</button>

//         </form>
//       </div>
//     </div>
//   )
// }


export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-600 px-4 flex items-center justify-center transition-all duration-700">

      {/* Contact Card */}
      <div
        className="
          w-full max-w-xl bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 mt-25 md:mt-36 mb-10
          transition-all duration-700
          hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02]
        "
      >
        {/* Heading */}
        <h2
          className="
            text-3xl font-extrabold text-green-700 text-center mb-2
            transition-all duration-700
            hover:text-green-800
            hover:[text-shadow:0_0_15px_rgba(34,197,94,0.7)]
            hover:tracking-wider
          "
        >
          Contact Us
        </h2>

        <p
          className="
            text-gray-500 text-center mb-6
            transition-all duration-700
            hover:text-gray-700
          "
        >
          We'd like to hear from you. Please fill out the form below.
        </p>

        {/* Form */}
        <form className="space-y-6">

          {/* Inputs */}
          {[
            { type: "text", placeholder: "Full Name" },
            { type: "email", placeholder: "Email Address" },
            { type: "tel", placeholder: "Phone Number" },
            { type: "text", placeholder: "Address" },
          ].map((input, i) => (
            <input
              key={i}
              type={input.type}
              placeholder={input.placeholder}
              className="
                w-full rounded-lg border border-gray-300 py-3 px-4 text-gray-700
                transition-all duration-700
                hover:border-green-400 hover:shadow-md
                focus:outline-none focus:ring-2 focus:ring-green-500
                focus:border-transparent focus:shadow-lg
                hover:scale-[1.02]
                cursor-pointer
              "
            />
          ))}

          {/* Textarea */}
          <textarea
            rows={3}
            placeholder="Your Message"
            className="
              w-full rounded-lg border border-gray-300 py-3 px-4 text-gray-700
              transition-all duration-700
              hover:border-green-400 hover:shadow-md
              focus:outline-none focus:ring-2 focus:ring-green-500
              focus:border-transparent focus:shadow-lg
              hover:scale-[1.02]
              cursor-pointer
            "
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="
              w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg
              transition-all duration-700
              hover:scale-105 hover:shadow-2xl
              hover:[text-shadow:0_0_15px_rgba(255,255,255,0.7)]
              active:scale-95
            "
          >
            Send Message
          </button>

        </form>
      </div>
    </div>
  )
}
