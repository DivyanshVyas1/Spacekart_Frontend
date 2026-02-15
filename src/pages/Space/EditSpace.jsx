import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSpace } from '../../context/SpaceContext';
import CreateSpace from './CreateSpace';

const EditSpace = () => {
  const { id } = useParams();
  const { fetchSpaceById, loading } = useSpace();
  const [spaceData, setSpaceData] = useState(null);

  useEffect(() => {
    if (id) {
      const loadSpace = async () => {
        const result = await fetchSpaceById(id);
        if (result.success && result.space) {
          setSpaceData(result.space);
        }
      };
      loadSpace();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]); // Only depend on id

  if (loading) return <p style={{ textAlign: 'center', padding: '2rem' }}>Loading space...</p>;

  if (!spaceData) {
    return <div>Space not found</div>;
  }

  return <CreateSpace initialData={spaceData} isEditMode={true} />;
};

export default EditSpace;
