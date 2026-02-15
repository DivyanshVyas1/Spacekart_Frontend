import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSpace } from '../../context/SpaceContext';
import Button from '../../components/Button';
import SpaceCard from '../../components/SpaceCard';
import { ToastContainer, toast, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './Hosting.css';

const Hosting = () => {
  const navigate = useNavigate();
  const { fetchMySpaces, deleteSpace } = useSpace();

  const [mySpaces, setMySpaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMySpaces = async () => {
      const spaces = await fetchMySpaces();
      setMySpaces(spaces);
      setLoading(false);
    };

    loadMySpaces();
  }, [fetchMySpaces]);

  const handleDeleteSpace = async (spaceId) => {
    if (!window.confirm('Are you sure you want to delete this space? This action cannot be undone.')) {
      return;
    }

    const result = await deleteSpace(spaceId);
    if (result.success) {
      toast.success('Space deleted successfully', {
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
      // Reload spaces
      const spaces = await fetchMySpaces();
      setMySpaces(spaces);
    } else {
      toast.error(result.error || 'Failed to delete space', {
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
  };

  if (loading) {
    return (
      <p style={{ textAlign: 'center', padding: '2rem' }}>
        Loading your spaces...
      </p>
    );
  }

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
      <div className="hosting-page">

        <div className="hosting-header">
          <h1 className="hosting-title">Your Spaces</h1>
          <Button variant="primary" onClick={() => navigate('/spaces/create')}>
            + Create New Space
          </Button>
        </div>

        {mySpaces.length === 0 ? (
          <div className="hosting-empty">
            <p>You haven't created any spaces yet.</p>
            <Button variant="primary" onClick={() => navigate('/spaces/create')}>
              Become a Host
            </Button>
          </div>
        ) : (
          <div className="hosting-spaces-grid">
            {mySpaces.map((space) => (
              <div key={space._id} className="hosting-space-item">
                <SpaceCard space={space} />
                <div className="hosting-space-actions">

                  <Button
                    variant="outline"
                    onClick={() => navigate(`/spaces/${space._id}/edit`)}
                  >
                    Edit
                  </Button>

                  <Button
                    variant="primary"
                    onClick={() => navigate(`/spaces/${space._id}`)}
                  >
                    View
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => handleDeleteSpace(space._id)}
                    style={{ background: '#dc3545', color: 'white', borderColor: '#dc3545' }}
                  >
                    Delete
                  </Button>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </>
  );
};

export default Hosting;
