import { useState } from "react";
import { Star } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { addReview, listReviews } from "../../api/profile";
import { shortDate } from "../../shared/format";
import { useToast } from "../../shared/toast";
import { useLoad } from "../../shared/useLoad";
import { Field, Loaded } from "../../shared/ui";
import { useAuth } from "../auth-users/auth";

function ReviewForm({ productId, onSaved }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!rating) {
      setError("Choose a star rating first.");
      return;
    }
    try {
      await addReview(productId, { rating, comment });
      onSaved();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form className="panel" onSubmit={submit}>
      <h3>Write a review</h3>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="stars" role="group" aria-label="Rating">
        {[1, 2, 3, 4, 5].map((n) => (
          <button type="button" key={n} aria-pressed={rating === n} aria-label={`${n} out of 5`} onClick={() => setRating(n)}>
            <Star size={26} fill={n <= rating ? "currentColor" : "none"} aria-hidden="true" />
          </button>
        ))}
      </div>
      <Field label="What should other shoppers know?" as="textarea" rows="3" required maxLength={1000} value={comment} onChange={(e) => setComment(e.target.value)} />
      <button className="btn">Post review</button>
    </form>
  );
}

export default function Reviews({ productId, onAdded }) {
  const { user } = useAuth();
  const location = useLocation();
  const toast = useToast();
  const reviews = useLoad(() => listReviews(productId), productId);

  return (
    <section className="reviews">
      <h2>Reviews</h2>
      <Loaded state={reviews}>
        {(rows) => {
          const mine = rows.some((r) => r.userId === user?.id);
          return (
            <>
              {!user && <p><Link to="/login" state={{ from: location.pathname }}>Log in</Link> to write a review.</p>}
              {user?.role === "CUSTOMER" && !mine && (
                <ReviewForm productId={productId} onSaved={() => { toast("Review posted"); reviews.reload(); onAdded(); }} />
              )}
              {!rows.length && <p>No reviews yet.</p>}
              <ul>
                {rows.map((r) => (
                  <li key={r.id}>
                    <span className="rating" aria-label={`${r.rating} out of 5`}>
                      {Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill={i < r.rating ? "currentColor" : "none"} aria-hidden="true" />)}
                    </span>
                    <p>{r.comment}</p>
                    <small>{r.userName}, {shortDate(r.createdAt)}</small>
                  </li>
                ))}
              </ul>
            </>
          );
        }}
      </Loaded>
    </section>
  );
}
