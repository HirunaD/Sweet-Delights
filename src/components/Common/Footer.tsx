import { useState } from "react";
import { Link } from "react-router-dom";
import { FiInstagram, FiFacebook, FiTwitter } from "react-icons/fi";
import { useToast } from "../../context/useToast";
import { isValidEmail } from "../../utils/validation";

const Footer = () => {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      showToast("Please enter a valid email address.", "error");
      return;
    }
    showToast("Thanks for subscribing!", "success");
    setEmail("");
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-3">Sweet Delights</h3>
          <p className="text-sm">
            Handcrafted cakes baked fresh for every celebration since day one.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#" aria-label="Instagram" className="hover:text-pink-400 transition-colors">
              <FiInstagram size={20} />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-pink-400 transition-colors">
              <FiFacebook size={20} />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-pink-400 transition-colors">
              <FiTwitter size={20} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/menu" className="hover:text-pink-400 transition-colors">Menu</Link></li>
            <li><Link to="/custom-cake" className="hover:text-pink-400 transition-colors">Custom Cake</Link></li>
            <li><Link to="/orders" className="hover:text-pink-400 transition-colors">My Orders</Link></li>
            <li><Link to="/contact" className="hover:text-pink-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>45 Baker Street, Colombo 03</li>
            <li>+94 77 123 4567</li>
            <li>hello@sweetdelights.lk</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-semibold mb-3">Newsletter</h4>
          <p className="text-sm mb-3">Get sweet deals in your inbox.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="px-3 py-2 rounded-lg text-black text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            <button
              type="submit"
              className="bg-pink-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-pink-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4 text-center text-sm">
        <p>© {new Date().getFullYear()} Sweet Delights. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
