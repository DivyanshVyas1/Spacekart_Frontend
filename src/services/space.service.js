import API from "./api";

export const allSpacesService = async (params) => {
  const res = await API.get('/spaces/all', {
    params,
    withCredentials: true,
  });
  return res.data;
};

export const getSpaceByIdService = async (_id) => {
  const res = await API.get(`/spaces/${_id}`, {
    withCredentials: true,
  });
  return res.data;
};

export const createSpaceService = async (data) => {
  const res = await API.post('/spaces/create', data, {
    withCredentials: true,
  });
  return res.data;
}

export const mySpacesService = async (data) => {
  const res = await API.get('/spaces/my', {
    data,
    withCredentials: true,
  });
  return res.data;
}

export const updateSpaceService = async (id, data) => {
  const res = await API.put(`/spaces/${id}`, data, {
    withCredentials: true,
  });
  return res.data;
}

export const deleteSpaceService = async (id) => {
  const res = await API.delete(`/spaces/${id}`, {
    withCredentials: true,
  });
  return res.data;
}