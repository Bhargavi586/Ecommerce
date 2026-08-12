import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../../services/product";
import { AppContext } from "../../context/AppContext";
import "./Shop.css";

const Shop = () => {
  const { search, setSearch } = useContext(AppContext);

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data);
    setFilteredProducts(data);
  };

  useEffect(() => {
    let data = [...products];

    if (search !== "") {
      data = data.filter((item) =>
        item.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category !== "All") {
      data = data.filter((item) => item.category === category);
    }

    if (sort === "low") {
      data.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      data.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(data);
  }, [products, search, category, sort]);

  return (
    <div className="shop">
      <h1>Our Collection</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search Sarees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Silk">Silk</option>
          <option value="Cotton">Cotton</option>
          <option value="Wedding">Wedding</option>
          <option value="Designer">Designer</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort By</option>
          <option value="low">Price Low → High</option>
          <option value="high">Price High → Low</option>
        </select>

        <button
          onClick={() => {
            setSearch("");
            setCategory("All");
            setSort("");
          }}
        >
          Reset
        </button>
      </div>

      {filteredProducts.length === 0 ? (
        <h2 className="no-products">No Products Found</h2>
      ) : (
        <div className="shop-grid">
          {filteredProducts.map((product) => (
            <div className="shop-card" key={product.id}>
              <img src={product.image} alt={product.title} />
              <h3>{product.title}</h3>
              <p className="price">₹{product.price}</p>
              <Link to={`/product/${product.id}`}>
                <button>View Details</button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Shop;