import axios from "axios";

const API = "http://localhost:5000/api/produk-layanan";

const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export const createProdukLayanan = async (formData) => {

  const user = getUser();

  formData.append("userId", user.id);
  formData.append("namaUser", user.nama);

  const res = await axios.post(API, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

export const getProdukLayanan = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const getProdukLayananById = async (id) => {
  const res = await axios.get(`${API}/${id}`);
  return res.data;
};

export const deleteProdukLayanan = async (id) => {

  const user = getUser();

  const res = await axios.delete(`${API}/${id}`, {
    data: {
      userId: user.id,
      namaUser: user.nama,
    },
  });

  return res.data;
};

export const updateProdukLayanan = async (id, formData) => {

  const user = getUser();

  formData.append("userId", user.id);
  formData.append("namaUser", user.nama);

  const res = await axios.put(`${API}/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};