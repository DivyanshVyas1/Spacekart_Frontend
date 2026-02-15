import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found">
      <div className="not-found-content">
        <h1 className="not-found-title">404</h1>
        <h2 className="not-found-subtitle">Page Not Found</h2>
        <p className="not-found-message">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/">
          <Button variant="primary" size="large">
            Go Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
