import axios from "axios";

const API = "http://localhost:5000/api/tipe-postingan";

// GET ALL
export const getTipePostingan = async () => {
  const res = await axios.get(API);

  return res.data;
};

// GET BY ID
export const getTipePostinganById = async (id) => {
  const res = await axios.get(`${API}/${id}`);

  return res.data;
};

// CREATE
export const createTipePostingan = async (data) => {
  const res = await axios.post(API, data);

  return res.data;
};

// UPDATE
export const updateTipePostingan = async (id, data) => {
  const res = await axios.put(`${API}/${id}`, data);

  return res.data;
};

// DELETE
export const deleteTipePostingan = async (id) => {
  const res = await axios.delete(`${API}/${id}`);

  return res.data;
};