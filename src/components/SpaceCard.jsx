import React from "react";
import { Link } from "react-router-dom";
import { formatPrice } from "../utils/formatPrice";
import Button from "./Button";
import { useAuth } from "../hooks/useAuth";
import "./SpaceCard.css";

const SpaceCard = ({ space, onBookClick }) => {
  const { _id, title, photos, price, interval, rating, ratingsCount, features } =
    space;
  const { user } = useAuth();

  const isOwnSpace =
    user &&
    space.host &&
    ((space.host._id && space.host._id === user._id) ||
      space.host === user._id);

  const renderStars = (rating = 0) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <span key={i} className="star filled">
          ★
        </span>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <span key="half" className="star half">
          ★
        </span>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <span key={`empty-${i}`} className="star">
          ☆
        </span>
      );
    }

    return stars;
  };

  return (
    <div className="space-card">
      <div className="space-card-image-container">
        <img
          src={photos?.[0] || "/default.jpg"}
          alt={title}
          className="space-card-image"
        />

        {!isOwnSpace && (
          <Button
            variant="primary"
            size="small"
            className="space-card-book-button"
            onClick={() => onBookClick?.(_id)}
          >
            BOOK NOW
          </Button>
        )}
      </div>

      <div className="space-card-content">
        <h3 className="space-card-title">{title}</h3>

        {features?.length > 0 && (
          <div className="space-card-features">
            {features.slice(0, 3).map((feature, index) => (
              <span key={index} className="space-card-feature">
                {feature}
              </span>
            ))}
          </div>
        )}

        <div className="space-card-footer">
          <div className="space-card-price">
            {formatPrice(price, "₹", interval)}
          </div>

          <div className="space-card-rating">
            <div className="space-card-stars">
              {renderStars(rating)}
            </div>
            {ratingsCount && (
              <span className="space-card-ratings-count">
                ({ratingsCount})
              </span>
            )}
          </div>
        </div>

        <Link
          to={`/spaces/${_id}`}
          className="space-card-details-link"
        >
          Details →
        </Link>
      </div>
    </div>
  );
};

export default SpaceCard;
