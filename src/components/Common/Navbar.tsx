import { Link, useLocation } from 'react-router-dom';
import { FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../../context/useCart';

const Navbar = () => {

  const location = useLocation();
  const { totalItems } = useCart();

  const isActive = (path: string) =>
    location.pathname === path ? 'text-pink-400 font-bold' : 'text-black';

  return (
    <nav className="backdrop-blur-2xl p-4 sticky top-0 z-50 ">
      <div className="container mx-auto flex justify-between items-center py-4">
        <Link to="/" className="text-5xl font-bold text-blue-950 w-3/5 flex justify-end">
          Sweet Delights
        </Link>
        <ul className="flex items-center font-semibold space-x-6">
          <li><Link to="/" className={`${isActive('/')} hover:text-pink-300`}>Home</Link></li>
          <li><Link to="/menu" className={`${isActive('/menu')} hover:text-pink-300`}>Menu</Link></li>
          <li><Link to="/custom-cake" className={`${isActive('/custom-cake')} hover:text-pink-300`}>Custom Cake</Link></li>
          <li><Link to="/orders" className={`${isActive('/orders')} hover:text-pink-300`}>Orders</Link></li>
          <li><Link to="/contact" className={`${isActive('/contact')} hover:text-pink-300`}>Contact</Link></li>
          <li>
            <Link to="/cart" className={`${isActive('/cart')} relative flex items-center hover:text-pink-300`}>
              <FiShoppingCart size={22} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
