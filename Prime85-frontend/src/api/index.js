import axiosRoot from 'axios';
import { JWT_TOKEN_KEY } from '../contexts/Auth.context';

export const axios = axiosRoot.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const deleteById = async (url, { arg: id }) => {
  await axios.delete(`${url}/${id}`);
};

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem(JWT_TOKEN_KEY);

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }

  return config;
});

export const post = async (url, { arg }) => {
  const { data } = await axios.post(url, arg);
  return data;
};

export async function getAll(url) {
  const { data } = await axios.get(url); 
  return data.items;
}

export async function getEarnings(url) {
  const { data } = await axios.get(url);
  return data.items;
}

export async function getById(url) {
  const { data } = await axios.get(url);
  return data;
}

export async function save(url, { arg: { id, ...data } }) {
  await axios({
    method: id ? 'PUT' : 'POST',
    url: `${url}/${id ?? ''}`,
    data,
  });
}

