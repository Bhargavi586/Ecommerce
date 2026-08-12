import { FaStar } from "react-icons/fa";
import "./Testimonials.css";

const Testimonials = () => {

  const reviews = [

    {
      id:1,
      name:"Priya Sharma",
      review:"Beautiful sarees with premium quality. The fabric and design exceeded my expectations.",
    },

    {
      id:2,
      name:"Ananya Reddy",
      review:"Fast delivery and excellent customer support. Highly recommended for wedding shopping.",
    },

    {
      id:3,
      name:"Sneha Patel",
      review:"Amazing collection and affordable prices. I loved every purchase from this store.",
    }

  ];

  return (

    <section className="testimonials">

      <h2>What Our Customers Say</h2>

      <div className="testimonial-grid">

        {reviews.map((item)=>(

          <div
            className="testimonial-card"
            key={item.id}
          >

            <div className="stars">

              <FaStar/>
              <FaStar/>
              <FaStar/>
              <FaStar/>
              <FaStar/>

            </div>

            <p className="review">

              "{item.review}"

            </p>

            <h3>{item.name}</h3>

          </div>

        ))}

      </div>

    </section>

  );

};

export default Testimonials;