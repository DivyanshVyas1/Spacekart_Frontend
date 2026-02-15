import React, { useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useSpace } from '../../context/SpaceContext';
import BookingCard from '../../components/BookingCard';
import './Booking.css';

const MyBookings = () => {
  const { user } = useAuth();
  const { bookings, fetchBookings, loading } = useSpace();

  useEffect(() => {
    if (user) {
      fetchBookings(user.id, 'renter');
    }
  }, [user, fetchBookings]);

  const handleBookAgain = (bookingId) => {
    const booking = bookings.find((b) => b.id === bookingId);
    if (booking) {
      window.location.href = `/spaces/${booking.spaceId}`;
    }
  };

  if (loading) return <p style={{ textAlign: 'center', padding: '2rem' }}>Loading bookings...</p>;

  return (
    <div className="booking-page">
      <div className="booking-header">
        <h1 className="booking-page-title">Rented (Own Space)</h1>
      </div>

      <div className="booking-calendar-section">
        <div className="calendar-placeholder">
          <h3>April 2024</h3>
          <p>Calendar view will be displayed here</p>
        </div>
      </div>

      <div className="booking-section">
        <div className="booking-section-header">
          <h2>Booked (For Yourself)</h2>
        </div>

        <div className="booking-list">
          {bookings.length === 0 ? (
            <p className="no-bookings">No bookings found</p>
          ) : (
            bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onBookAgain={handleBookAgain}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MyBookings;
