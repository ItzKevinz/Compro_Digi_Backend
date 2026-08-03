import axios from "axios";

const API = "http://localhost:5000/api/halaman";

const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export const createHalaman = async (data) => {

  const user = getUser();

  data.userId = user.id;
  data.namaUser = user.nama;

  const res = await axios.post(API, data);

  return res.data;
};

export const getHalaman = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const getHalamanById = (id) => axios.get(`${API}/${id}`);

export const updateHalaman = (id, data) => {

  const user = getUser();

  data.userId = user.id;
  data.namaUser = user.nama;

  return axios.put(`${API}/${id}`, data);

};

export const deleteHalaman = (id) => {

  const user = getUser();

  return axios.delete(`${API}/${id}`, {
    data: {
      userId: user.id,
      namaUser: user.nama,
    },
  });

};

export const updateHalamanStatus = (id, status) =>
  axios.put(`${API}/status/${id}`, {
    status,
  });