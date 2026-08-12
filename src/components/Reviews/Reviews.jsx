import { useEffect, useState } from "react";
import { getReviews, addReview } from "../../services/review";
import "./Reviews.css";

const Reviews = ({ productId }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  useEffect(() => {
    if (productId) {
      loadReviews();
    }
  }, [productId]);

  const loadReviews = async () => {
    const data = await getReviews(productId);
    setReviews(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please Login First");
      return;
    }

    if (!comment.trim()) {
      alert("Please write a review");
      return;
    }

    const reviewData = {
      product_id: productId,
      user_id: user.id,
      username: user.username,
      rating,
      comment,
    };

    const response = await addReview(reviewData);

    if (response) {
      setComment("");
      setRating(5);
      loadReviews();
    } else {
      alert("Failed To Add Review");
    }
  };

  return (
    <div className="reviews">
      <h2>Customer Reviews</h2>

      {/* Review Form */}
      <form className="review-form" onSubmit={handleSubmit}>
        <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
          <option value={5}>★★★★★ (5)</option>
          <option value={4}>★★★★☆ (4)</option>
          <option value={3}>★★★☆☆ (3)</option>
          <option value={2}>★★☆☆☆ (2)</option>
          <option value={1}>★☆☆☆☆ (1)</option>
        </select>

        <textarea
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        <button type="submit">Submit Review</button>
      </form>

      {/* Review List */}
      {reviews.length === 0 ? (
        <p className="no-reviews">No Reviews Yet. Be the first to review!</p>
      ) : (
        reviews.map((review) => (
          <div className="review-card" key={review.id}>
            <h3>{review.username}</h3>
            <p className="stars">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</p>
            <p>{review.comment}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Reviews;