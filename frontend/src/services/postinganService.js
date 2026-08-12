import axios from "axios";

const API = "http://localhost:5000/api/postingan";

const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};


export const getPostingan = async (kategori) => {
  const res = await axios.get(API, {
    params: {
      kategori,
    },
  });

  return res.data;
};


export const createPostingan = async (data) => {
  const user = getCurrentUser();

  const res = await axios.post(API, {
    ...data,
    userId: user.id,
    namaUser: user.nama,
  });

  return res.data;
};


export const updatePostingan = async (id, data) => {
  const user = getCurrentUser();

  const res = await axios.put(`${API}/${id}`, {
    ...data,
    userId: user.id,
    namaUser: user.nama,
  });

  return res.data;
};


export const deletePostingan = async (id) => {
  const user = getCurrentUser();

  const res = await axios.delete(`${API}/${id}`, {
    data: {
      userId: user.id,
      namaUser: user.nama,
    },
  });

  return res.data;
};


export const getPostinganById = async (id) => {
  const res = await axios.get(`${API}/${id}`);

  return res.data;
};


export const updatePostinganStatus = async (id, status) => {
  const user = getCurrentUser();

  const res = await axios.put(`${API}/status/${id}`, {
    status,
    userId: user.id,
    namaUser: user.nama,
  });

  return res.data;
};


export const getPostinganPublish = async (kategori) => {
  const res = await axios.get(`${API}/publish`, {
    params: {
      kategori,
    },
  });

  return res.data;
};