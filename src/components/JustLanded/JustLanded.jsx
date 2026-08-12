import { useEffect, useState } from "react";
import { getAllProducts } from "../../services/product";
import "./JustLanded.css";

const JustLanded = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    getAllProducts().then((data) => {
      // newest first — reverse if your table has no created_at/sort field
      setItems([...data].reverse().slice(0, 4));
    });
  }, []);

  return (
    <section className="just-landed">
      <h2>Just Landed</h2>
      <p className="landed-subtitle">Discover our newest saree collections</p>

      <div className="landed-container">
        {items.map((item) => (
          <div className="landed-card" key={item.id}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <p>₹{item.price?.toLocaleString("en-IN")}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default JustLanded;