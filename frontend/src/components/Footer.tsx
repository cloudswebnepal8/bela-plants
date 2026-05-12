import { FaFacebook, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaTiktok } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-green-800 text-white">
            <div className="max-w-7xl ms-auto px-6 py-12 grid gap-10 md:grid-cols-3">

                {/* Brands  */}
                <div>
                    <h3 className="font-bold text-2xl mb-3 text-green-500">Bela Plants</h3>
                    <p className="text-green-300 leading-relaxed">Bringing nature closer to your home with fresh , healthy and beautiful plants.</p>
                </div>
                {/* Contact info */}
                <div>
                    <h4 className="text-lg font-semibold mb-4">Contact</h4>
                    <ul className="space-y-3 text-green-200">
                        <li className="flex items-center gap-3">
                            <FaPhoneAlt className="text-green-600"/>
                            <span>+977 9815889854</span>
                        </li>
                        <li className="flex items-center gap-3">
                        
                            <FaMapMarkerAlt className="text-green-600"/>
                            <span>Tinkune , Kathmandu</span>
                        </li>
                    </ul>
                </div>

                {/* social links  */}
                <div>
                    <h4 className="text-left font-bold mb-4">Follow us</h4>

                    <div className="flex gap-4">

                        <a 
                        href="https://www.facebook.com/belaplantsgallery/" target="_blank" 
                        className="p-3 rounded-full bg-green-700 hover:bg-green-600 
                        transition duration-300">
                            <FaFacebook/>
                            </a>
                        <a href="https://www.instagram.com/belaplantsgallery/?hl=en"  target="_blank" 
                         className="p-3 rounded-full bg-green-700 hover:bg-green-600 
                        transition duration-300"
                        
                        >
                            <FaInstagram/>
                        </a>
                        <a href="https://www.tiktok.com/@belaplantsgallery" target="_blank"  
                        className="p-3 rounded-full bg-green-700 hover:bg-green-600 
                        transition duration-300">
                            <FaTiktok/>
                        </a>

                    </div>

                </div>
            </div>


            {/* bottom bar  */}
            <div className="border-t border-green-500 text-center py-4 text-sm text-green-300">
                @ 2026 Bela Plants. All rights Reserved.
            </div>
        </footer>
    )
}
