import api from './axiosInstance';

export const getBikes = async (
  scope: 'global' | 'user' | 'device',
  id?: string
) => {
  const res = await api.get('/bikes', {
    params: { scope, id },
  });
  return res.data;
};
