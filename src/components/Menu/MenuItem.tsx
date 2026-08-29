import React from "react";
import { Link } from "react-router-dom";
import { formatCurrency } from "../../utils/format";

interface MenuItemProps {
  name: string;
  price: number;
  image: string;
  id: number;
}

const MenuItem: React.FC<MenuItemProps> = ({ name, price, image, id }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-4 text-center flex flex-col transition-transform hover:-translate-y-1 hover:shadow-xl">
      <Link to={`/product/${id}`} className="block">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-40 w-full object-cover rounded-md"
        />
      </Link>
      <h3 className="text-lg sm:text-xl font-semibold mt-4">{name}</h3>
      <p className="text-pink-600 font-bold mt-1">{formatCurrency(price)}</p>
      <Link
        to={`/product/${id}`}
        className="mt-4 bg-pink-600 text-white px-4 py-2 rounded-full hover:bg-pink-700 transition-colors"
      >
        View
      </Link>
    </div>
  );
};

export default MenuItem;
