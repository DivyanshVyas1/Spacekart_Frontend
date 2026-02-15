import API from './api';

export const registerService = async (data) => {
  const res = await API.post('/users/register', data, {
    withCredentials: true,
  });

  return res.data;
};

export const loginService = async (data) => {
  const res = await API.post('/users/login', data, {
    withCredentials: true,
  });

  return res.data;
};

export const getProfileService = async () => {
  const res = await API.get('/users/profile', {
    withCredentials: true,
  });

  return res.data;
};

export const logoutService = async () => {
  const res = await API.post('/users/logout', {}, {
    withCredentials: true,
  });
  return res.data;
}