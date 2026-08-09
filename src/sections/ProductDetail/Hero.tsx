import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { cakes } from "../../constants/Home/cakeTypes";
import { useCart } from "../../context/useCart";

const Hero = () => {
  const params = useParams();
  const navigate = useNavigate();
  const id = params.id ? parseInt(params.id, 10) : null;

  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();

  const product = cakes.find((cake) => cake.id === id);

  const handleAddToCart = () => {
    if (product) {
      addToCart(
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
        },
        quantity
      );
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2000);
    }
  };

  const handleOrderNow = () => {
    handleAddToCart();
    navigate("/cart");
  };

  const handleBack = () => {
    navigate(-1); // Navigate to the previous page
  };

  const handleQuantityChange = (type: "increase" | "decrease") => {
    if (type === "increase") {
      setQuantity((prev) => prev + 1);
    } else if (type === "decrease" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  if (!product) {
    return (
      <div className="container mx-auto text-center">Product not found!</div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 text-white">
      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-0 md:space-x-8 md:divide-x-2 md:divide-yellow-500">
        <div className="w-full md:w-1/2">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 sm:h-80 md:h-[400px] object-cover rounded-lg shadow-lg"
          />
        </div>
        <div className="w-full md:w-1/2 md:pl-8 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">{product.name}</h1>
          {/* <p className="text-lg text-gray-300 mb-4">Product Code: {product.code || 'N/A'}</p> */}
          <p className="text-base sm:text-lg mb-6">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Exercitationem quo sint molestiae fuga autem velit suscipit ad,
            rerum, dolor ducimus repellat quis tempora sunt vel voluptatem error
            architecto, dolores cumque!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-2">
            <div className="flex items-center gap-4 mb-2 sm:mb-6">
              <p className="text-lg">Quantity:</p>
              <div className="flex items-center gap-1">
                <button
                  className="bg-yellow-500 text-black px-4 py-2 rounded-md hover:bg-yellow-600"
                  onClick={() => handleQuantityChange("decrease")}
                >
                  -
                </button>
                <span className="px-4 py-2 bg-gray-800 rounded-md">
                  {quantity}
                </span>
                <button
                  className="bg-yellow-500 text-black px-4 py-2 rounded-md hover:bg-yellow-600"
                  onClick={() => handleQuantityChange("increase")}
                >
                  +
                </button>
              </div>
            </div>
            <div>
              {/* <p className="line-through text-gray-400 text-lg mb-1">${product.originalPrice || '20.00'}</p> */}
              <p className="text-3xl text-yellow-500 font-bold">
                {product.price}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-stretch sm:items-end gap-2 mt-6">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center sm:justify-end">
              <button
                className="bg-gray-700 text-white px-10 py-2 rounded-2xl hover:bg-gray-800 transition-colors"
                onClick={handleBack}
              >
                Back
              </button>
              <button
                className="bg-yellow-500 text-black px-6 py-2 rounded-2xl hover:bg-yellow-600 transition-colors"
                onClick={handleOrderNow}
              >
                Order Now
              </button>
              <button
                className="bg-yellow-500 text-black px-8 py-2 rounded-2xl hover:bg-yellow-600 transition-colors"
                onClick={handleAddToCart}
              >
                Add Cart
              </button>
            </div>
            {justAdded && (
              <p className="text-green-400 font-semibold text-center sm:text-right">
                Added to cart!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
