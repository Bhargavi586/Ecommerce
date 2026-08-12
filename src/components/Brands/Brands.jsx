import "./Brands.css";

const Brands = () => {
  const brands = [
    "Kanchipuram",
    "Banarasi",
    "Cotton",
    "Designer",
    "Silk",
    "Wedding",
    "Party Wear",
    "Linen",
  ];

  return (
    <section className="brands">
      <h2>Our Collections</h2>

      <div className="brands-container">
        {brands.map((brand, index) => (
          <div className="brand-card" key={index}>
            {brand}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Brands;