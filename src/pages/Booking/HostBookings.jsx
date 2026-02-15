import React, { useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useSpace } from '../../context/SpaceContext';
import BookingCard from '../../components/BookingCard';
import './Booking.css';

const HostBookings = () => {
  const { user } = useAuth();
  const { bookings, fetchBookings, loading } = useSpace();

  useEffect(() => {
    if (user) {
      fetchBookings(user.id, 'host');
    }
  }, [user, fetchBookings]);

  if (loading) return <p style={{ textAlign: 'center', padding: '2rem' }}>Loading bookings...</p>;

  return (
    <div className="booking-page">
      <h1 className="booking-page-title">Host Bookings</h1>
      <div className="booking-list">
        {bookings.length === 0 ? (
          <p className="no-bookings">No bookings found</p>
        ) : (
          bookings.map((booking) => <BookingCard key={booking.id} booking={booking} />)
        )}
      </div>
    </div>
  );
};

export default HostBookings;
