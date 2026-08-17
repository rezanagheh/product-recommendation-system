import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import useDebounce from "./hooks/useDebounce";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const debouncedSearch = useDebounce(search, 500);

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;

    const matchesSearch = product.title
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());

    return matchesCategory && matchesPrice && matchesSearch;
  });

  const similarProducts = selectedProduct
    ? products.filter(
        (product) =>
          product.category === selectedProduct.category &&
          product.id !== selectedProduct.id,
      )
    : [];

  useEffect(() => {
    const savedProducts = localStorage.getItem("products");

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      fetch("https://fakestoreapi.com/products")
        .then((response) => response.json())
        .then((data) => {
          setProducts(data);
          localStorage.setItem("products", JSON.stringify(data));
        });
    }
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>Product Recommendation System</h1>
        <p>Find the products you are looking for</p>
      </header>

      <div className="search">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="categories">
        {categories.map((category) => (
          <button key={category} onClick={() => setSelectedCategory(category)}>
            {category}
          </button>
        ))}
      </div>

      <div className="price-filter">
        <label>
          Minimum Price:
          <input
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(Number(e.target.value))}
          />
        </label>

        <label>
          Maximum Price:
          <input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </label>
      </div>

      {selectedProduct && (
        <div>
          <h2>Selected Product</h2>

          <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
            width="200"
          />

          <h3>{selectedProduct.title}</h3>

          <p>${selectedProduct.price}</p>

          <p>{selectedProduct.category}</p>
        </div>
      )}

      {selectedProduct && similarProducts.length > 0 && (
        <div>
          <h2>Similar Products</h2>

          <div className="products">
            {similarProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={setSelectedProduct}
              />
            ))}
          </div>
        </div>
      )}

      <div className="products">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={setSelectedProduct}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
