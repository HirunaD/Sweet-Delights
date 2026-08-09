import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';
import { useCart } from '../../context/useCart';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/custom-cake', label: 'Custom Cake' },
  { to: '/orders', label: 'Orders' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const location = useLocation();
  const { totalItems } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path: string) =>
    location.pathname === path ? 'text-pink-500 font-bold' : 'text-blue-950';

  const CartIcon = () => (
    <Link
      to="/cart"
      onClick={() => setMenuOpen(false)}
      className={`${isActive('/cart')} relative flex items-center hover:text-pink-400 transition-colors`}
      aria-label="Cart"
    >
      <FiShoppingCart size={24} />
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
          {totalItems}
        </span>
      )}
    </Link>
  );

  return (
    <nav className="backdrop-blur-2xl sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto flex justify-between items-center px-4 sm:px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-950 whitespace-nowrap"
        >
          Sweet Delights
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden md:flex items-center font-semibold space-x-6 lg:space-x-8">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`${isActive(link.to)} hover:text-pink-400 transition-colors`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <CartIcon />
          </li>
        </ul>

        {/* Mobile controls: cart + hamburger */}
        <div className="flex items-center gap-5 md:hidden">
          <CartIcon />
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="text-blue-950 hover:text-pink-400 transition-colors"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${
          menuOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col bg-white/95 backdrop-blur-xl px-6 pb-4 font-semibold shadow-md">
          {navLinks.map((link) => (
            <li key={link.to} className="border-b border-pink-100 last:border-none">
              <Link
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`${isActive(link.to)} block py-3 hover:text-pink-400 transition-colors`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
