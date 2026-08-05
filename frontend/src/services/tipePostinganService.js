import axios from "axios";

const API = "http://localhost:5000/api/tipe-postingan";


export const getTipePostingan = async () => {
  const res = await axios.get(API);

  return res.data;
};


export const getTipePostinganById = async (id) => {
  const res = await axios.get(`${API}/${id}`);

  return res.data;
};


export const createTipePostingan = async (data) => {
  const res = await axios.post(API, data);

  return res.data;
};


export const updateTipePostingan = async (id, data) => {
  const res = await axios.put(`${API}/${id}`, data);

  return res.data;
};


export const deleteTipePostingan = async (id) => {
  const res = await axios.delete(`${API}/${id}`);

  return res.data;
};