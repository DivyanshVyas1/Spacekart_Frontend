import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Button from "./Button";
import "./Navbar.css";
import {BsPersonFill } from "react-icons/bs";

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // console.log("Navbar - isAuthenticated:", isAuthenticated, "user:", user);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="navbar-logo-image">
            {/* Uses file from public/logo.png */}
            <img src="/logo.png" alt="Spacekart logo" />
          </span>
          <span className="navbar-logo-text">SPACEKART</span>
        </Link>

        <div className="navbar-links">
          <Link to="/" className="navbar-link">
            HOME
          </Link>
          <Link to="/bookings" className="navbar-link">
            BOOKINGS
          </Link>
          <Link to="/hosting" className="navbar-link">
            HOSTING
          </Link>
          <Link to="/proposals" className="navbar-link">
            PROPOSALS
          </Link>
        </div>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <>
              <Link to="/profile"className="navbar-user-icon" >
                <BsPersonFill color="#007bff" size={32} />
              </Link>
              <button onClick={handleLogout} className="navbar-logout">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="outline" size="small">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="small">
                  Sign Up
                </Button>
              </Link>
            </>
          )}
          <button
            className="navbar-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="navbar-mobile-menu">
          <Link
            to="/"
            className="navbar-mobile-link"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            HOME
          </Link>
          <Link
            to="/bookings"
            className="navbar-mobile-link"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            BOOKINGS
          </Link>
          <Link
            to="/hosting"
            className="navbar-mobile-link"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            HOSTING
          </Link>
          <Link
            to="/proposals"
            className="navbar-mobile-link"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            PROPOSALS
          </Link>
          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                className="navbar-mobile-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                PROFILE
              </Link>
              <button className="navbar-mobile-link" onClick={handleLogout}>
                LOGOUT
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="navbar-mobile-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                LOGIN
              </Link>
              <Link
                to="/register"
                className="navbar-mobile-link"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                SIGN UP
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
