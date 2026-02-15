/**
 * FILE OVERVIEW
 * -------------
 * Proposals page.
 *
 * RESPONSIBILITIES:
 * - Show two main tabs:
 *   1. "Requirements": list of all proposals (requirements) posted by users.
 *      - Hosts can click "Propose your space →" for requirements they do not own.
 *      - A quick inline form appears to choose one of the host's spaces and write a message.
 *   2. "Received Proposals": offers made by hosts for the current user's requirements.
 *      - User can review each offer, view space details, and accept an offer.
 * - Coordinate with `SpaceContext` to:
 *   - Fetch requirements and incoming offers.
 *   - Load host's own spaces.
 *   - Call `proposeSpaceForRequirement` and `acceptIncomingOffer`.
 * - Use `react-toastify` to show non-blocking feedback instead of alerts.
 *
 * CONTROL FLOW HIGHLIGHTS:
 * - On mount, fetches requirements and (if user is logged in) incoming offers and host spaces.
 * - `openProposalForm` is intentionally synchronous and only uses already-fetched spaces
 *   to avoid the 4–5 second delay you previously experienced.
 * - After accepting an offer, the component refreshes data and navigates to `/bookings`.
 */

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSpace } from '../../context/SpaceContext';
import { useAuth } from '../../hooks/useAuth';
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './Proposals.css';

const Proposals = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    requirements,
    fetchRequirements,
    fetchMySpaces,
    proposeSpaceForRequirement,
    incomingOffers,
    fetchIncomingOffers,
    acceptIncomingOffer,
  } = useSpace();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mySpaces, setMySpaces] = useState([]);
  const [activeRequirementId, setActiveRequirementId] = useState(null);
  const [selectedSpaceId, setSelectedSpaceId] = useState('');
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('requirements'); // 'requirements' or 'received'

  useEffect(() => {
    fetchRequirements();
  }, [fetchRequirements]);

  useEffect(() => {
    // Check if user has spaces - if yes, they should be treated as host
    const checkAndLoadSpaces = async () => {
      if (user) {
        const spaces = await fetchMySpaces();
        setMySpaces(spaces);
        
        // If user has spaces, they can propose (backend will handle role update)
        // We allow them to propose regardless of role if they have spaces
        if (spaces.length > 0) {
          setSelectedSpaceId(spaces[0]._id);
        }
      }
    };
    
    checkAndLoadSpaces();
  }, [user, fetchMySpaces]);

  useEffect(() => {
    if (user) {
      fetchIncomingOffers();
    }
  }, [user, fetchIncomingOffers]);

  const openProposalForm = (requirementId) => {
    if (!user) {
      toast.error('Please login to propose your space.', {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      navigate('/login');
      return;
    }

    // Use already-loaded spaces to keep UI instant.
    // If user has no spaces, redirect them to create one.
    if (mySpaces.length === 0) {
      toast.info('You need to create a space first to propose it.', {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      navigate('/hosting');
      return;
    }

    // Ensure a default selected space
    if (!selectedSpaceId && mySpaces.length > 0) {
      setSelectedSpaceId(mySpaces[0]._id);
    }

    setActiveRequirementId(requirementId);
  };

  const handleSendProposal = async (requirementId) => {
    if (!selectedSpaceId) {
      toast.warning('Please select a space.', {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      return;
    }
    const res = await proposeSpaceForRequirement(requirementId, selectedSpaceId, message);
    if (!res.success) {
      toast.error(res.error || 'Failed to send proposal', {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });
      return;
    }
    setMessage('');
    setActiveRequirementId(null);
    toast.success('Proposal sent successfully!', {
      position: "bottom-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };


  return (
    <>
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
      <div className="proposals-page">
        <header className="proposals-header">
          <button type="button" className="proposals-back" onClick={() => navigate(-1)} aria-label="Back">
            ←
          </button>
          <h1 className="proposals-page-title">Proposals</h1>
          <button type="button" className="proposals-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            ☰
          </button>
        </header>

        {/* Tab Navigation */}
        <div className="proposals-tabs">
          <button
            type="button"
            className={`proposals-tab ${activeTab === 'requirements' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('requirements');
              fetchRequirements();
            }}
          >
            Requirements ({requirements.length})
          </button>
          <button
            type="button"
            className={`proposals-tab ${activeTab === 'received' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('received');
              if (user) {
                fetchIncomingOffers();
              }
            }}
          >
            Received Proposals ({incomingOffers.length})
          </button>
        </div>

      <main className="proposals-list">
        {activeTab === 'requirements' && (
          <>
            {requirements.length === 0 ? (
              <p className="proposals-empty">No requirements posted yet.</p>
            ) : (
              requirements.map((req) => {
                const isOwnRequirement =
                  user &&
                  req.ownerId &&
                  (req.ownerId === user._id || req.ownerId === user.id);

                return (
                  <article key={req.id} className="proposals-card">
                    <div className="proposals-card-top">
                      <div className="proposals-user">
                        <div className="proposals-avatar">
                          {req.userAvatar ? (
                            <img src={req.userAvatar} alt={req.userName} />
                          ) : (
                            <span className="proposals-avatar-placeholder">👤</span>
                          )}
                        </div>
                        <span className="proposals-name">
                          {req.userName}
                          {isOwnRequirement && ' (You)'}
                        </span>
                      </div>
                      <button type="button" className="proposals-dots" aria-label="More options">
                        ⋮
                      </button>
                    </div>
                    <p className="proposals-text">{req.text}</p>
                    {!isOwnRequirement && (
                      <div className="proposals-card-actions">
                        <button
                          type="button"
                          className="proposals-proposal-btn"
                          onClick={() => openProposalForm(req.id)}
                        >
                          Propose your space →
                        </button>
                      </div>
                    )}

                    {!isOwnRequirement && activeRequirementId === req.id && mySpaces.length > 0 && (
                      <div className="proposals-offer-form">
                        <select
                          className="proposals-space-select"
                          value={selectedSpaceId}
                          onChange={(e) => setSelectedSpaceId(e.target.value)}
                        >
                          {mySpaces.map((space) => (
                            <option key={space._id} value={space._id}>
                              {space.title || 'Untitled space'}
                            </option>
                          ))}
                        </select>
                        <textarea
                          className="proposals-message-input"
                          placeholder="Write a message to the user..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                        />
                        <div className="proposals-offer-actions">
                          <button
                            type="button"
                            className="proposals-proposal-btn"
                            onClick={() => handleSendProposal(req.id)}
                          >
                            Send proposal
                          </button>
                          <button
                            type="button"
                            className="proposals-cancel-btn"
                            onClick={() => setActiveRequirementId(null)}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </>
        )}

        {activeTab === 'received' && (
          <div className="proposals-received-section">
            {!user ? (
              <p className="proposals-empty">Please login to see received proposals.</p>
            ) : incomingOffers.length === 0 ? (
              <p className="proposals-empty">No proposals received yet for your requirements.</p>
            ) : (
              <>
                <h2 className="proposals-received-title">Proposals received for your requirements</h2>
                <div className="proposals-received-list">
                  {incomingOffers.map((offer) => (
                    <div key={offer.id} className="proposals-received-card">
                      <div className="proposals-received-main">
                        <div>
                          <div className="proposals-received-host">{offer.hostName}</div>
                          <div className="proposals-received-space">{offer.spaceTitle}</div>
                          {offer.message && (
                            <div className="proposals-received-text">{offer.message}</div>
                          )}
                        </div>
                        <div className="proposals-received-status">
                          <span className={`status-badge status-${offer.status}`}>
                            {offer.status}
                          </span>
                          {offer.status === 'pending' && (
                            <button
                              type="button"
                              className="proposals-accept-btn"
                              onClick={async () => {
                                const res = await acceptIncomingOffer(offer.id);
                                if (res?.success) {
                                  toast.success('Proposal accepted! Booking created and proposal deleted.', {
                                    position: "bottom-right",
                                    autoClose: 3000,
                                    hideProgressBar: false,
                                    closeOnClick: false,
                                    pauseOnHover: true,
                                    draggable: true,
                                    progress: undefined,
                                    theme: "light",
                                    transition: Bounce,
                                  });
                                  // Refresh offers and requirements after accepting
                                  fetchIncomingOffers();
                                  fetchRequirements();
                                  // Optionally navigate to bookings page after a short delay
                                  setTimeout(() => {
                                    navigate('/bookings');
                                  }, 2000);
                                } else {
                                  toast.error(res?.error || 'Failed to accept proposal', {
                                    position: "bottom-right",
                                    autoClose: 2000,
                                    hideProgressBar: false,
                                    closeOnClick: false,
                                    pauseOnHover: true,
                                    draggable: true,
                                    progress: undefined,
                                    theme: "light",
                                    transition: Bounce,
                                  });
                                }
                              }}
                            >
                              Accept
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="proposals-received-proposal-text">
                        For requirement: {offer.proposalText}
                      </div>
                      {offer.spaceId && (
                        <div className="proposals-received-actions">
                          <button
                            type="button"
                            className="proposals-view-space-btn"
                            onClick={() => navigate(`/spaces/${offer.spaceId}`)}
                          >
                            View Space Details →
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </main>
      </div>
    </>
  );
};

export default Proposals;
