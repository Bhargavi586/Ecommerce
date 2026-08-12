import "./TopBar.css";

const TopBar = () => {
  return (
    <div className="top-bar">
      <p>
        ✨ Free Shipping on orders above ₹999 | Use code{" "}
        <span className="highlight">ETHNIC30</span> for 30% off
      </p>
    </div>
  );
};

export default TopBar;