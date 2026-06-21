import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
  FaPrint,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaChevronRight,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#020a1a] text-white pt-16 font-bold ">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 lg:grid-cols-4 gap-10 -mt-12">
        {/* Contact */}
        <div>
          <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>

          <div className="space-y-4 text-gray-300">
            <p className="flex items-center gap-3 hover:tracking-widest hover:text-blue-950 transition-all duration-300 ">
              <FaMapMarkerAlt /> 123 Street, New York, USA
            </p>

            <p className="flex items-center gap-3 hover:tracking-widest hover:text-blue-950 transition-all duration-300">
              <FaEnvelope /> info@example.com
            </p>

            <p className="flex items-center gap-3 hover:tracking-widest hover:text-blue-950 transition-all duration-300">
              <FaPhone /> +012 345 67890
            </p>

            <p className="flex items-center gap-3 hover:tracking-widest hover:text-blue-950 transition-all duration-300">
              <FaPrint /> +012 345 67890
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3 mt-6">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
              (Icon, index) => (
                <div
                  key={index}
                  className="w-10 h-10 rounded-full bg-blue-950 text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-blue-950 transition"
                >
                  <Icon />
                </div>
              ),
            )}
          </div>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-3xl font-bold mb-6">Company</h3>

          <ul className="space-y-4 text-gray-300 ">
            {[
              "About",
              "Careers",
              "Blog",
              "Press",
              "Gift Cards",
              "Magazine",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 cursor-pointer hover:tracking-widest hover:text-blue-950 transition-all duration-200"
              >
                <FaChevronRight />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-3xl font-bold mb-6">Support</h3>

          <ul className="space-y-4 text-gray-300">
            {[
              "Contact",
              "Legal Notice",
              "Privacy Policy",
              "Terms & Conditions",
              "Sitemap",
              "Cookie Policy",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 cursor-pointer hover:tracking-widest hover:text-blue-950 transition-all duration-300"
              >
                <FaChevronRight />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Language & Payment */}
        <div>
          <div className="flex gap-3 mb-8">
            <select className="bg-transparent border border-gray-500 rounded-lg p-3 w-full">
              <option className="text-black">English</option>
              <option className="text-black">Arabic</option>
            </select>

            <select className="bg-transparent border border-gray-500 rounded-lg p-3 w-full">
              <option className="text-black">USD</option>
              <option className="text-black">INR</option>
            </select>
          </div>

          <h3 className="text-3xl font-bold mb-5">Payments</h3>

          <div className="flex flex-wrap gap-3">
            {["VISA", "MASTER", "PAYPAL", "DISCOVER"].map((item) => (
              <div
                key={item}
                className="bg-white text-black px-4 py-2 rounded-md text-sm font-semibold"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-3 text-gray-300">
          <p>© Your Site Name, All Rights Reserved.</p>

          <p>
            Designed By:- <span className="text-cyan-400">Saumya Devi❤️</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
