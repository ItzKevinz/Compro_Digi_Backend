import axios from "axios";

const API = "http://localhost:5000/api/postingan-menu";

export const getPostinganMenu = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const getPostinganMenuById = async (id) => {
  const res = await axios.get(`${API}/${id}`);
  return res.data;
};

export const createPostinganMenu = async (data) => {
  const res = await axios.post(API, data);
  return res.data;
};

export const updatePostinganMenu = async (id, data) => {
  const res = await axios.put(`${API}/${id}`, data);
  return res.data;
};

export const deletePostinganMenu = async (id) => {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
};  

export const updatePostinganMenuStatus = (id, status) =>
  axios.put(`${API}/status/${id}`, { status });