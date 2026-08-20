import { useEffect, useState } from "react";
import { getAllProducts } from "../../services/product";
import "./Categories.css";

const Categories = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await getAllProducts();

      const uniqueCategories = [];

      data.forEach((item) => {
        const exists = uniqueCategories.find(
          (cat) => cat.category === item.category
        );

        if (!exists) {
          uniqueCategories.push(item);
        }
      });

      setCategories(uniqueCategories);
    } catch (error) {
      console.log("Error loading products:", error);
    }
  };

  return (
    <section className="categories">

      <h2>Shop By Category</h2>

      <div className="category-grid">

        {categories.map((item) => (
          <div className="category-card" key={item.id}>

            <img
              src={item.image}
              alt={item.category}
            />

            <h3>{item.category}</h3>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Categories;
