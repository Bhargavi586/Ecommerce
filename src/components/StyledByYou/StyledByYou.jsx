import "./StyledByYou.css";

const styles = [
  {
    img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop",
    title: "Elegant Traditional Look",
  },
  {
    img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?q=80&w=600&auto=format&fit=crop",
    title: "Wedding Collection Look",
  },
  {
    img: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?q=80&w=600&auto=format&fit=crop",
    title: "Modern Saree Style",
  },
  {
    img: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop",
    title: "Festive Fashion",
  },
];

const StyledByYou = () => {
  return (
    <section className="styled-section">
      <h2>Styled By You</h2>

      <p className="styled-text">
        Get inspired by our beautiful customers styling our sarees.
      </p>

      <div className="styled-container">
        {styles.map((item, index) => (
          <div className="styled-card" key={index}>
            <img src={item.img} alt={item.title} />
            <h3>{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StyledByYou;