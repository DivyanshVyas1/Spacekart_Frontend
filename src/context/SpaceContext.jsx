/**
 * FILE OVERVIEW
 * -------------
 * Central React context for all "domain data" in the app:
 * - Spaces (public listings & host-owned spaces)
 * - Bookings (for both renters and hosts)
 * - Requirements (proposals) and incoming space offers
 * - Global search / filter state
 *
 * WHY THIS EXISTS:
 * - Keeps API interaction and state management in one place instead of scattering
 *   Axios calls throughout page components.
 * - Allows pages (`Home`, `Search`, `Hosting`, `Proposals`, `MyBookings`, etc.)
 *   to simply call high-level methods like `fetchSpaces`, `createSpace`,
 *   `addRequirement`, `fetchIncomingOffers`, etc.
 *
 * IMPORTANT PATTERNS:
 * - Uses `useCallback` to memoize functions that are used in `useEffect` deps
 *   (prevents infinite render loops).
 * - Maintains a single `loading` flag so the UI can show spinners where needed.
 */

import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { allSpacesService, getSpaceByIdService, mySpacesService, createSpaceService, updateSpaceService, deleteSpaceService } from '../services/space.service';
import { bookingService } from '../services/booking.service';
import { createProposalService, getProposalsService, proposeSpaceService, getIncomingOffersService, acceptOfferService } from '../services/proposal.service';

const SpaceContext = createContext(null);

export const SpaceProvider = ({ children }) => {
  const [spaces, setSpaces] = useState([]);
  const [selectedSpace, setSelectedSpace] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [requirements, setRequirements] = useState([]);
  const [incomingOffers, setIncomingOffers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    type: 'parking',
    interval: 'monthly',
    location: '',
    date: null,
    priceRange: null,
    instantBook: false,
    deposit: false,
  });

  const mapProposal = (proposal) => ({
    id: proposal._id,
    text: proposal.text,
    userName: proposal.userName || 'Guest',
    userAvatar: proposal.userAvatar || '',
    ownerId: proposal.createdBy ? proposal.createdBy.toString() : null,
  });
  const mapOffer = (offer) => ({
    id: offer._id,
    message: offer.message || '',
    status: offer.status,
    proposalId: offer.proposal?._id,
    proposalText: offer.proposal?.text,
    hostName: offer.host?.name,
    spaceTitle: offer.space?.title,
    spaceId: offer.space?._id || offer.space,
  });

  const fetchSpaces = useCallback(async (searchParams) => {
    try {
      setLoading(true);
      // Use provided params or current filters state
      const params = searchParams || filters;
      const data = await allSpacesService(params);
      setSpaces(data.spaces || []);
    } catch (error) {
      console.error("Fetch spaces error:", error);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty deps - we'll use filters from closure or pass explicitly

  useEffect(() => {
    fetchSpaces();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run once on mount

  const fetchRequirements = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getProposalsService();
      if (data.success) {
        setRequirements((data.proposals || []).map(mapProposal));
      }
      return data;
    } catch (error) {
      console.error("Fetch requirements error:", error);
      setRequirements([]);
      return {
        success: false,
        error: error.response?.data?.message || "Failed to fetch requirements",
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const addRequirement = async (text, user = { name: 'Guest' }) => {
    try {
      setLoading(true);
      const payload = {
        text,
        userName: user.name || 'Guest',
        userAvatar: user.avatar || '',
      };
      const data = await createProposalService(payload);
      if (data.success && data.proposal) {
        const mapped = mapProposal(data.proposal);
        setRequirements((prev) => [mapped, ...prev]);
      }
      return data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to post requirement",
      };
    } finally {
      setLoading(false);
    }
  };

  const fetchSpaceById = useCallback(async (_id) => {
    try {
      setLoading(true);
      const data = await getSpaceByIdService(_id);
      setSelectedSpace(data.space);
      return data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to fetch space details",
      };
    } finally {
      setLoading(false);
    }
  }, []);


  const createSpace = async (spaceData) => {
    try {
      setLoading(true);
      const data = await createSpaceService(spaceData);
      // If space created successfully, refresh user profile to update role
      if (data.success) {
        // The backend automatically sets role to 'host' when space is created
        // User profile will be refreshed on next page load or login
      }
      return data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to create space",
      };
    } finally {
      setLoading(false);
    }
  };

  const fetchMySpaces = async () => {
    try {
      setLoading(true);
      const data = await mySpacesService();
      return data.spaces || [];
    } catch (error) {
      console.error("Fetch my spaces error:", error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const updateSpace = async (id, spaceData) => {
    try {
      setLoading(true);
      const data = await updateSpaceService(id, spaceData);
      if (data.success) {
        // Refresh spaces list
        await fetchSpaces();
        // Update selected space if it's the one being updated
        if (selectedSpace && selectedSpace._id === id) {
          setSelectedSpace(data.space);
        }
      }
      return data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to update space",
      };
    } finally {
      setLoading(false);
    }
  };

  const fetchBookings = useCallback(async (userId, type = 'renter') => {
    try {
      setLoading(true);
      const data = await bookingService.getBookings(userId, type);
      if (data.success) {
        // Transform booking data to match component expectations
        const transformedBookings = (data.bookings || []).map(booking => ({
          id: booking._id,
          spaceId: booking.space?._id || booking.space,
          spaceTitle: booking.space?.title || 'Unknown Space',
          price: booking.totalAmount,
          interval: booking.interval,
          rating: 5, // Default rating, can be added to booking model later
          startDate: booking.startDate,
          endDate: booking.endDate,
          status: booking.status,
          booking: booking // Keep original booking data for reference
        }));
        setBookings(transformedBookings);
      }
      return data;
    } catch (error) {
      console.error("Fetch bookings error:", error);
      setBookings([]);
      return {
        success: false,
        error: error.response?.data?.message || "Failed to fetch bookings",
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const createBooking = async (bookingData) => {
    try {
      setLoading(true);
      const data = await bookingService.createBooking(bookingData);
      if (data.success) {
        // Refresh bookings list
        // Note: userId and type would need to be passed, but for now we'll just return success
      }
      return data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to create booking",
      };
    } finally {
      setLoading(false);
    }
  };

  const deleteSpace = async (id) => {
    try {
      setLoading(true);
      const data = await deleteSpaceService(id);
      if (data.success) {
        // Refresh spaces list
        await fetchSpaces();
        // Clear selected space if it's the one being deleted
        if (selectedSpace && selectedSpace._id === id) {
          setSelectedSpace(null);
        }
      }
      return data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to delete space",
      };
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = useCallback((newFilters) => {
    setFilters(prevFilters => ({ ...prevFilters, ...newFilters }));
  }, []);

  const proposeSpaceForRequirement = async (proposalId, spaceId, message) => {
    try {
      setLoading(true);
      const data = await proposeSpaceService(proposalId, { spaceId, message });
      return data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to propose space",
      };
    } finally {
      setLoading(false);
    }
  };

  const fetchIncomingOffers = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getIncomingOffersService();
      if (data.success) {
        setIncomingOffers((data.offers || []).map(mapOffer));
      }
      return data;
    } catch (error) {
      console.error("Fetch offers error:", error);
      setIncomingOffers([]);
      return {
        success: false,
        error: error.response?.data?.message || "Failed to fetch offers",
      };
    } finally {
      setLoading(false);
    }
  }, []);

  const acceptIncomingOffer = async (offerId) => {
    try {
      setLoading(true);
      const data = await acceptOfferService(offerId);
      if (data.success) {
        setIncomingOffers((prev) =>
          prev.map((o) =>
            o.id === offerId ? { ...o, status: "accepted" } : o
          )
        );
      }
      return data;
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Failed to accept offer",
      };
    } finally {
      setLoading(false);
    }
  };

  const value = {
    spaces,
    selectedSpace,
    bookings,
    requirements,
    incomingOffers,
    loading,
    filters,
    addRequirement,
    fetchRequirements,
    fetchSpaces,
    fetchSpaceById,
    fetchMySpaces,
    createSpace,
    updateSpace,
    deleteSpace,
    fetchBookings,
    createBooking,
    setSelectedSpace,
    updateFilters,
    proposeSpaceForRequirement,
    fetchIncomingOffers,
    acceptIncomingOffer,
  };

  return <SpaceContext.Provider value={value}>{children}</SpaceContext.Provider>;
};

export const useSpace = () => {
  const context = useContext(SpaceContext);
  if (!context) {
    throw new Error('useSpace must be used within a SpaceProvider');
  }
  return context;
};
