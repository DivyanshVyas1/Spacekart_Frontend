/**
 * FILE OVERVIEW
 * -------------
 * SpaceDetails page.
 *
 * RESPONSIBILITIES:
 * - Fetch and display full information about a single space:
 *   - Main photo, title, features, host details, and various specs.
 * - Let renters book the space by:
 *   - Choosing an interval (monthly / daywise).
   *   - Picking a start date.
 *   - Triggering `createBooking` from `SpaceContext`.
 * - Hide the booking panel when the current user is the host of the space
 *   (you should not be able to book your own listing).
 *
 * CONTROL FLOW:
 * - On mount: use `useParams` to get `:_id` and then call `fetchSpaceById(_id)`.
 * - While `loading`: show a loading message.
 * - If space not found: show a fallback message.
 * - On "BOOK NOW":
 *   - Validate start date.
 *   - Call `createBooking` with spaceId, startDate, interval.
 *   - On success: navigate to `/bookings`.
 */

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSpace } from "../../context/SpaceContext";
import { useAuth } from "../../hooks/useAuth";
import { formatPrice } from "../../utils/formatPrice";
import Button from "../../components/Button";
import "./SpaceDetails.css";

const SpaceDetails = () => {
  const { _id } = useParams();
  const navigate = useNavigate();

  const { selectedSpace, fetchSpaceById, createBooking, loading } = useSpace();

  const { user } = useAuth();

  const [interval, setInterval] = useState("monthly");
  const [selectedDate, setSelectedDate] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    if (_id) fetchSpaceById(_id);
  }, [_id, fetchSpaceById]);

  const handleBookNow = async () => {
    if (!selectedDate) {
      alert("Please select a start date");
      return;
    }

    if (bookingLoading) return;

    setBookingLoading(true);
    try {
      const res = await createBooking({
        spaceId: _id,
        startDate: selectedDate,
        interval,
      });

      if (res?.success) {
        navigate("/bookings");
      } else {
        alert(res?.error || "Booking failed");
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("Something went wrong while booking");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <p style={{ textAlign: "center", padding: "2rem" }}>
        Loading space details...
      </p>
    );
  }

  if (!selectedSpace) {
    return (
      <p style={{ textAlign: "center", padding: "2rem" }}>Space not found</p>
    );
  }

  const isOwnSpace =
    user &&
    selectedSpace.host &&
    ((selectedSpace.host._id && selectedSpace.host._id === user._id) ||
      selectedSpace.host === user._id);

  const renderStars = (rating = 5) => {
    const stars = [];
    const full = Math.floor(rating);

    for (let i = 0; i < 5; i++) {
      stars.push(
        <span key={i} className={`star ${i < full ? "filled" : ""}`}>
          ★
        </span>,
      );
    }
    return stars;
  };

  return (
    <div className="space-details">
      <div className="space-details-container">
        {/* LEFT SECTION */}
        <div className="space-details-left">
          <div className="space-details-image-container">
            <img
              src={selectedSpace.photos?.[0] || "/default.jpg"}
              alt={selectedSpace.title}
              className="space-details-image"
            />
          </div>

          {!isOwnSpace && (
            <div className="space-details-booking-section">
              <div className="space-details-interval-selector">
                <h3>Select interval</h3>
                <div className="interval-buttons">
                  <button
                    className={`interval-button ${interval === "monthly" ? "active" : ""}`}
                    onClick={() => setInterval("monthly")}
                  >
                    Monthly
                  </button>

                  <button
                    className={`interval-button ${interval === "daywise" ? "active" : ""}`}
                    onClick={() => setInterval("daywise")}
                  >
                    Daywise
                  </button>
                </div>
              </div>

              <div className="space-details-date-selector">
                <h3>Select start date</h3>
                <input
                  type="date"
                  value={selectedDate}
                  min={new Date().toISOString().split("T")[0]}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="space-details-date-input"
                />
              </div>

              <Button
                variant="primary"
                size="large"
                fullWidth
                onClick={handleBookNow}
                disabled={bookingLoading}
                icon="→"
                iconPosition="right"
              >
                {bookingLoading ? "Processing..." : "BOOK NOW"}
              </Button>
            </div>
          )}
        </div>

        {/* RIGHT SECTION */}
        <div className="space-details-right">
          {selectedSpace.available && (
            <span className="space-details-available">Available now</span>
          )}

          <h1 className="space-details-title">{selectedSpace.title}</h1>

          {selectedSpace.features?.length > 0 && (
            <div className="space-details-features">
              {selectedSpace.features.map((feature, index) => (
                <span key={index} className="space-details-feature">
                  {feature}
                </span>
              ))}
            </div>
          )}

          <div className="space-details-price">
            {formatPrice(selectedSpace.price, "₹", interval)}
          </div>

          <div className="space-details-rating">
            <div className="space-details-stars">
              {renderStars(selectedSpace.rating)}
            </div>
            {selectedSpace.ratingsCount && (
              <span className="space-details-ratings-count">
                ({selectedSpace.ratingsCount} Ratings)
              </span>
            )}
          </div>

          <div className="space-details-specs">
            <div className="space-details-spec">
              <strong>Type:</strong> {selectedSpace.type}
            </div>

            <div className="space-details-spec">
              <strong>Size:</strong> {selectedSpace.size}
            </div>

            <div className="space-details-spec">
              <strong>Price:</strong>{" "}
              {formatPrice(selectedSpace.price, "₹", "monthly")} / Month |{" "}
              {formatPrice(selectedSpace.priceHourly || 50, "₹", "hourly")} /
              Hour
            </div>

            <div className="space-details-spec">
              <strong>Security Deposit:</strong>{" "}
              {selectedSpace.securityDeposit
                ? formatPrice(selectedSpace.securityDeposit, "₹")
                : "None"}
            </div>

            <div className="space-details-spec">
              <strong>Minimum Rental:</strong> {selectedSpace.minimumRental}
            </div>

            <div className="space-details-spec">
              <strong>Access:</strong> {selectedSpace.access}
            </div>
          </div>

          <div className="space-details-host">
            <div className="space-details-host-avatar">
              {selectedSpace.host?.avatar ? (
                <img
                  src={selectedSpace.host.avatar}
                  alt={selectedSpace.host.name}
                />
              ) : (
                <span>👤</span>
              )}
            </div>

            <div className="space-details-host-info">
              <div className="space-details-host-name">
                {selectedSpace.host?.name}
              </div>

              <div className="space-details-host-description">
                {selectedSpace.host?.description || "Trusted Host"}
              </div>

              <div className="space-details-host-rating">
                {renderStars(selectedSpace.host?.rating || 5)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpaceDetails;
