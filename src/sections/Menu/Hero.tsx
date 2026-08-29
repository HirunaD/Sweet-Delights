import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import MenuItem from "../../components/Menu/MenuItem";
import { ProductGridSkeleton } from "../../components/Common/Skeleton";
import { getProducts, getCategories } from "../../services/productService";
import { Product, SortOption } from "../../types/product";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc", label: "Name: A to Z" },
];

const Hero = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>(["All"]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");

  const selectedCategory = category || "All";

  // Load category list once.
  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  // Re-fetch products whenever filters change (debounced search).
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      getProducts({ search, category: selectedCategory, sort })
        .then(setProducts)
        .finally(() => setLoading(false));
    }, 250);
    return () => clearTimeout(timer);
  }, [search, selectedCategory, sort]);

  const handleCategoryChange = (cat: string) => {
    if (cat === "All") navigate("/menu");
    else navigate(`/menu/${cat}`);
  };

  return (
    <section className="container mx-auto px-4 sm:px-6 my-12">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">Our Menu</h2>

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 max-w-3xl mx-auto">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search cakes..."
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOption)}
          className="py-2 px-4 rounded-full border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-pink-400"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-full border transition-colors ${
              selectedCategory === cat
                ? "bg-pink-600 text-white border-pink-600"
                : "bg-white text-pink-600 hover:bg-pink-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products */}
      {loading ? (
        <ProductGridSkeleton />
      ) : products.length === 0 ? (
        <div className="text-center text-white py-16">
          <p className="text-2xl font-semibold mb-2">No cakes found</p>
          <p className="text-pink-100">
            Try a different search term or category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {products.map((cake) => (
            <MenuItem
              key={cake.id}
              id={cake.id}
              name={cake.name}
              price={cake.price}
              image={cake.image}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Hero;
