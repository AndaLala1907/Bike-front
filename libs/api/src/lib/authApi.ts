import api from './axiosInstance';

//  Login API call
export const loginUser = async (email: string, password: string) => {
  const response = await api.post('/auth/login', {
    email,
    password,
  });
  console.log('LOGIN RESPONSE:', response.data); // ➕ shto këtë për test
  return response.data;
};

//  Register API call
export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
  weight: number;
  role: string;
}) => {
  const response = await api.post('/auth/register', data);
  return response.data;
};
