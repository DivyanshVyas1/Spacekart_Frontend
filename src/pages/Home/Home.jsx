/**
 * FILE OVERVIEW
 * -------------
 * Home / landing page for Spacekart.
 *
 * RESPONSIBILITIES:
 * - Present the main entry points into the app:
 *   - "Rent Here" → goes to the search page.
 *   - "For more"  → goes to the Info page explaining how the platform works.
 * - Allow users to quickly post a **requirement** (proposal) from the hero form.
 * - Showcase "spotlight" spaces using `SpaceCard` components.
 * - Provide quick category shortcuts (storage vs parking) to the search page.
 *
 * DATA SOURCES:
 * - `useAuth()` to know who is posting the requirement.
 * - `useSpace()` to read currently loaded spaces and to call `addRequirement`.
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSpace } from '../../context/SpaceContext';
import { useAuth } from '../../hooks/useAuth';
import SpaceCard from '../../components/SpaceCard';
import Button from '../../components/Button';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { spaces, addRequirement } = useSpace();
  const [requirementText, setRequirementText] = useState('');
  const [posted, setPosted] = useState(false);

  const categories = [
    { name: 'Ware House', image: '/warehouse.jpg', type: 'storage' },
    { name: 'Guest Parking', image: '/house-parking.webp', type: 'parking' },
    { name: 'Godown', image: '/godown.webp', type: 'storage' },
    { name: 'Self Storage', image: '/self-storage.jpg', type: 'storage' },
    { name: 'Parking zone', image: '/parking-zone.jpg', type: 'parking' },
  ];

  const handlePostRequirement = (e) => {
    e.preventDefault();
    if (!requirementText.trim()) return;
    addRequirement(requirementText, user || { name: 'Guest' });
    setRequirementText('');
    setPosted(true);
    setTimeout(() => setPosted(false), 3000);
  };

  const handleBookClick = (spaceId) => {
    navigate(`/spaces/${spaceId}`);
  };

  const spotlightSpaces = spaces;

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="home-hero">
        <div className="home-hero-content">
          <div className="home-hero-left">
            <h1 className="home-hero-title">WHAT ARE YOU LOOKING FOR ?</h1>
            <div className="home-hero-actions">
              <Button variant="primary" onClick={() => navigate('/search')}>
                Rent Here
              </Button>
              <Button
                variant="secondary"
                icon="→"
                iconPosition="right"
                
                onClick={() => navigate('/info')}
              >
                For more
              </Button>
            </div>
            <form onSubmit={handlePostRequirement} className="home-hero-requirement">
              <div className="home-requirement-card">
                <div className="home-requirement-header">
                  <span className="home-requirement-label">Post your requirement</span>
                  <span className="home-requirement-hint">Describe what kind of space you need</span>
                </div>
                <div className="home-requirement-input-row">
                  <input
                    type="text"
                    className="home-requirement-input"
                    placeholder="E.g. Need 15m x 15m storage in Chennai, under ₹5,000 / month"
                    value={requirementText}
                    onChange={(e) => setRequirementText(e.target.value)}
                  />
                  <Button type="submit" variant="primary" size="medium" className="home-post-btn">
                    Post requirement
                  </Button>
                </div>
                {posted && (
                  <p className="home-posted-msg">Your requirement has been posted.</p>
                )}
              </div>
            </form>
          </div>
          <div className="home-hero-right">
            <div className="home-hero-diagonal-split">
              <button
                className="diagonal-button diagonal-button-storage"
                onClick={() => navigate('/search?type=storage')}
              >
                <span className="diagonal-button-text boldonse-regular">STORAGE</span>
              </button>
              <button
                className="diagonal-button diagonal-button-parking"
                onClick={() => navigate('/search?type=parking')}
              >
                <span className="diagonal-button-text boldonse-regular">PARKING</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="home-categories">
        <div className="home-categories-grid">
          {categories.map((category, index) => (
            <div
              key={index}
              className="home-category-card"
              onClick={() => navigate(`/search?type=${category.type}`)}
            >
              <img src={category.image} alt={category.name} />
              <span>{category.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Spotlight Section */}
      <section className="home-spotlight">
        <h2 className="home-section-title">SPOTLIGHTS -</h2>
        <div className="home-spotlight-grid">
          {spotlightSpaces.map((space) => (
            <SpaceCard
              key={space._id || space.id}
              space={space}
              onBookClick={handleBookClick}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
