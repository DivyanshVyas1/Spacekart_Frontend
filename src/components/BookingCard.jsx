import React from 'react';
import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/formatPrice';
import { formatDate } from '../utils/formatDate';
import Button from './Button';
import './BookingCard.css';

const BookingCard = ({ booking, onBookAgain }) => {
  const { id, spaceTitle, price, interval, rating, startDate, endDate, status } = booking;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }

    const emptyStars = 5 - fullStars;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star">☆</span>);
    }

    return stars;
  };

  return (
    <div className="booking-card">
      <div className="booking-card-header">
        <h3 className="booking-card-title">{spaceTitle}</h3>
        <span className={`booking-card-status booking-status-${status}`}>
          {status}
        </span>
      </div>

      <div className="booking-card-content">
        <div className="booking-card-info">
          <div className="booking-card-price">
            {formatPrice(price, '$', interval)}
          </div>

          {startDate && endDate && (
            <div className="booking-card-dates">
              {formatDate(startDate)} - {formatDate(endDate)}
            </div>
          )}

          {rating && (
            <div className="booking-card-rating">
              <div className="booking-card-stars">{renderStars(rating)}</div>
            </div>
          )}
        </div>

        <div className="booking-card-actions">
          <Link to={`/bookings/${id}`} className="booking-card-details-link">
            Details →
          </Link>
          {onBookAgain && (
            <Button
              variant="primary"
              size="small"
              onClick={() => onBookAgain(id)}
            >
              Book Again
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
