import { useEffect, useState } from "react";
import { cakes } from "../../constants/Home/cakeTypes";
import MenuItem from "../../components/Menu/MenuItem";
import { useNavigate, useParams } from "react-router-dom";

const Menu = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Get unique categories
  const categories = ["All", ...new Set(cakes.map((cake) => cake.category))];

  // Filter cakes by selected category
  const filteredCakes =
    selectedCategory === "All"
      ? cakes
      : cakes.filter((cake) => cake.category === selectedCategory);

  useEffect(() => {
    if (category) {
      setSelectedCategory(category); // Update the selected category based on the URL parameter
    }
  }, [category]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === "All") {
      navigate("/menu")
    } else
    navigate(`/menu/${category}`);
  };

  return (
    <section className="container mx-auto px-4 sm:px-6 my-12">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">Our Menu</h2>

      {/* Category Buttons */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryChange(category)}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base rounded-full border transition-colors ${
              selectedCategory === category
                ? "bg-pink-600 text-white border-pink-600"
                : "bg-white text-pink-600 hover:bg-pink-50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Display Cakes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
        {filteredCakes.map((cake) => (
          <MenuItem
            key={cake.id}
            name={cake.name}
            price={cake.price}
            image={cake.image}
            id={cake.id}
          />
        ))}
      </div>
    </section>
  );
};

export default Menu;
