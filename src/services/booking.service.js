import API from './api';

export const bookingService = {
  /**
   * Get bookings for a user
   * @param {string} userId - User ID (not needed, comes from auth)
   * @param {string} type - 'renter' or 'host'
   * @returns {Promise} Array of bookings
   */
  getBookings: async (userId, type = 'renter') => {
    const res = await API.get('/bookings', {
      params: { type },
      withCredentials: true,
    });
    return res.data;
  },

  /**
   * Get booking by ID
   * @param {string} id - Booking ID
   * @returns {Promise} Booking data
   */
  getBookingById: async (id) => {
    const res = await API.get(`/bookings/${id}`, {
      withCredentials: true,
    });
    return res.data;
  },

  /**
   * Create new booking
   * @param {Object} bookingData - Booking data { spaceId, startDate, interval }
   * @returns {Promise} Created booking data
   */
  createBooking: async (bookingData) => {
    const res = await API.post('/bookings/create', bookingData, {
      withCredentials: true,
    });
    return res.data;
  },

  /**
   * Update booking status
   * @param {string} id - Booking ID
   * @param {Object} bookingData - Updated booking data { status }
   * @returns {Promise} Updated booking data
   */
  updateBooking: async (id, bookingData) => {
    const res = await API.put(`/bookings/${id}`, bookingData, {
      withCredentials: true,
    });
    return res.data;
  },

  /**
   * Cancel booking
   * @param {string} id - Booking ID
   * @returns {Promise}
   */
  cancelBooking: async (id) => {
    const res = await API.post(`/bookings/${id}/cancel`, {}, {
      withCredentials: true,
    });
    return res.data;
  },
};
