import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../../context/useCart";
import { useToast } from "../../context/useToast";
import { getProductById } from "../../services/productService";
import { Product } from "../../types/product";
import { CAKE_SIZES, CAKE_FLAVORS } from "../../constants/customization";
import { ProductDetailSkeleton } from "../../components/Common/Skeleton";
import Customization from "../../components/Product/Customization";
import { formatCurrency } from "../../utils/format";

const Hero = () => {
  const params = useParams();
  const navigate = useNavigate();
  const id = params.id ? parseInt(params.id, 10) : null;

  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState(CAKE_SIZES[0].label);
  const [flavor, setFlavor] = useState(CAKE_FLAVORS[0].label);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (id === null) {
      setLoading(false);
      return;
    }
    setLoading(true);
    getProductById(id)
      .then(setProduct)
      .finally(() => setLoading(false));
  }, [id]);

  const sizeModifier =
    CAKE_SIZES.find((s) => s.label === size)?.priceModifier ?? 0;
  const unitPrice = product ? product.price + sizeModifier : 0;

  const buildCartPayload = () => {
    if (!product) return null;
    return {
      id: product.id,
      name: product.name,
      price: unitPrice,
      image: product.image,
      size,
      flavor,
      message: message.trim() || undefined,
    };
  };

  const handleAddToCart = () => {
    const payload = buildCartPayload();
    if (!payload) return;
    addToCart(payload, quantity);
    showToast(`${product!.name} added to cart`, "success");
  };

  const handleOrderNow = () => {
    const payload = buildCartPayload();
    if (!payload) return;
    addToCart(payload, quantity);
    navigate("/cart");
  };

  const handleQuantityChange = (type: "increase" | "decrease") => {
    setQuantity((prev) =>
      type === "increase" ? prev + 1 : prev > 1 ? prev - 1 : prev
    );
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <ProductDetailSkeleton />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center text-white">
        <h1 className="text-3xl font-bold mb-4">Product not found</h1>
        <button
          onClick={() => navigate("/menu")}
          className="bg-yellow-500 text-black px-6 py-2 rounded-2xl hover:bg-yellow-600 transition-colors"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 text-white">
      <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8">
        <div className="w-full md:w-1/2 md:sticky md:top-28">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 sm:h-80 md:h-[420px] object-cover rounded-lg shadow-lg"
          />
        </div>
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
            {product.name}
          </h1>
          <p className="text-base sm:text-lg mb-4">{product.description}</p>
          <p className="text-3xl text-yellow-500 font-bold mb-6">
            {formatCurrency(unitPrice)}
          </p>

          <Customization
            size={size}
            flavor={flavor}
            message={message}
            onSizeChange={setSize}
            onFlavorChange={setFlavor}
            onMessageChange={setMessage}
          />

          {/* Quantity */}
          <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
            <p className="text-lg">Quantity:</p>
            <div className="flex items-center gap-1">
              <button
                className="bg-yellow-500 text-black px-4 py-2 rounded-md hover:bg-yellow-600"
                onClick={() => handleQuantityChange("decrease")}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="px-4 py-2 bg-gray-800 rounded-md">{quantity}</span>
              <button
                className="bg-yellow-500 text-black px-4 py-2 rounded-md hover:bg-yellow-600"
                onClick={() => handleQuantityChange("increase")}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              className="bg-gray-700 text-white px-8 py-3 rounded-2xl hover:bg-gray-800 transition-colors"
              onClick={() => navigate(-1)}
            >
              Back
            </button>
            <button
              className="flex-1 bg-yellow-500 text-black px-6 py-3 rounded-2xl font-semibold hover:bg-yellow-600 transition-colors"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
            <button
              className="flex-1 bg-pink-600 text-white px-6 py-3 rounded-2xl font-semibold hover:bg-pink-700 transition-colors"
              onClick={handleOrderNow}
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
