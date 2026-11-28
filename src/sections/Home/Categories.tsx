import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAvailableProducts } from "../../services/cakeService";

interface Product {
  id: string | number;
  name: string;
  description: string | null;
  price: number;
  category: string;
  image_url: string | null;
}

const FALLBACK_IMAGE = "/assets/images/Menu/chocolate-truffle.jpg";
const formatLkr = (price: number) =>
  new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    maximumFractionDigits: 2,
  }).format(price);

const Categories = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadProducts = async () => {
      try {
        const availableProducts = await getAvailableProducts();
        if (isMounted) setProducts(availableProducts ?? []);
      } catch (error) {
        console.error("Unable to load available products:", error);
        if (isMounted) setHasError(true);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    void loadProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="container mx-auto px-4 sm:px-6 py-12">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">Our Cakes</h2>

      {isLoading ? (
        <div
          aria-label="Loading cakes"
          aria-busy="true"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8"
        >
          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="animate-pulse overflow-hidden rounded-lg bg-white p-4 shadow-lg"
            >
              <div className="h-40 w-full rounded-md bg-pink-100" />
              <div className="mt-4 h-5 w-3/4 rounded bg-pink-100" />
              <div className="mt-3 h-4 w-full rounded bg-pink-100" />
              <div className="mt-2 h-4 w-2/3 rounded bg-pink-100" />
              <div className="mt-4 h-6 w-1/3 rounded bg-pink-100" />
            </div>
          ))}
        </div>
      ) : hasError ? (
        <p role="alert" className="text-center text-white">
          We couldn’t load the cakes right now. Please try again later.
        </p>
      ) : products.length === 0 ? (
        <p className="text-center text-white">No cakes are available right now.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {products.map((product) => (
            <article
              key={product.id}
              className="flex flex-col overflow-hidden rounded-lg bg-white p-4 text-center shadow-lg"
            >
              <img
                src={product.image_url || FALLBACK_IMAGE}
                alt={product.name}
                onError={(event) => {
                  event.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="h-40 w-full rounded-md object-cover"
              />
              <p className="mt-4 text-sm font-medium text-pink-600">
                {product.category}
              </p>
              <h3 className="mt-1 text-xl font-semibold text-gray-900">
                {product.name}
              </h3>
              {product.description && (
                <p className="mt-2 flex-grow text-sm text-gray-600">
                  {product.description}
                </p>
              )}
              <p className="mt-4 font-bold text-pink-600">
                {formatLkr(product.price)}
              </p>
              <Link
                to={`/product/${product.id}`}
                className="mt-4 inline-block rounded-full bg-pink-600 px-4 py-2 text-white transition-colors hover:bg-pink-700"
              >
                View
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Categories;
