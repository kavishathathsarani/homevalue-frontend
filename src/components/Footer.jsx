import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { HiHome } from "react-icons/hi";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-red-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 text-xl font-semibold mb-4">
            <HiHome className="text-2xl" />
            <span>HomeValue</span>
          </div>
          <p className="text-sm text-gray-200 mb-4">
            Accurate house price predictions powered by AI. 
            Make smarter real estate decisions in Sri Lanka
          </p>

          <div className="flex gap-3">
            <SocialIcon><FaFacebookF /></SocialIcon>
            <SocialIcon><FaTwitter /></SocialIcon>
            <SocialIcon><FaInstagram /></SocialIcon>
            <SocialIcon><FaLinkedinIn /></SocialIcon>
          </div>
        </div>
        <div>
          <h3 className="font-semibold mb-4">Home</h3>
          <ul className="space-y-2 text-sm text-gray-200">
            <li>Predict House Value</li>
            <li>About Us</li>
            <li>Contact</li>
            <li>FAQ</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-4">CONTACT US</h3>
          <ul className="space-y-3 text-sm text-gray-200">
            <li className="flex items-center gap-2">
              <MdEmail /> info@homevaluepredictor.lk
            </li>
            <li className="flex items-center gap-2">
              <FaPhoneAlt /> (+94) 11 2222222
            </li>
            <li className="flex items-center gap-2">
              <MdLocationOn /> Colombo 05, Sri Lanka
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-red-700">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-200">
          <p>©2025 HomeValue Predictor. All rights reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ children }) => (
  <div className="w-8 h-8 rounded-full bg-red-700 flex items-center justify-center hover:bg-red-600 cursor-pointer transition">
    {children}
  </div>
);

export default Footer;
