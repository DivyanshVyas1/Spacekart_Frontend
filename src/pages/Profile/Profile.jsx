import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import './Profile.css';
import { FaUserCircle } from "react-icons/fa";

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1 className="profile-title">Profile</h1>
        <form className="profile-form">
          <div className="profile-avatar">
            <div className="avatar-placeholder"><FaUserCircle size={122} color="#007bff" /></div>
            <Button variant="outline" size="small">
              Change Photo
            </Button>
          </div>

          <label>Full Name</label>
          <input
            name="name"
            value={formData.name}
            required
            readOnly
          />

          <label>Email Address</label>
          <input
            name="email"
            type="email"
            value={formData.email}
            required
            readOnly
          />

          <label>Phone Number</label>
          <input
            name="phone"
            type="tel"
            value={formData.phone}
            required
            readOnly
          />

          <div className="profile-actions">
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={() => navigate('/')}
            >
              Back to Home
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
