import axios from "axios";

const API = "http://localhost:5000/api/layanan";

const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export const getLayanan = async (tipe = null) => {
  const res = await axios.get(API, {
    params: tipe ? { tipe } : {},
  });

  return res.data;
};

export const createLayanan = async (formData) => {
  const user = getCurrentUser();

  formData.append("userId", user.id);
  formData.append("namaUser", user.nama);

  const res = await axios.post(API, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};

export const getLayananById = async (id) => {
  const res = await axios.get(`${API}/${id}`);

  return res.data;
};

export const updateLayanan = async (id, formData) => {
  const user = getCurrentUser();

  formData.append("userId", user.id);
  formData.append("namaUser", user.nama);

  const res = await axios.put(
    `${API}/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data;
};

export const deleteLayanan = async (id) => {
  const user = getCurrentUser();

  const res = await axios.delete(`${API}/${id}`, {
    data: {
      userId: user.id,
      namaUser: user.nama,
    },
  });

  return res.data;
};

export const getLayananProduk = async () => {
  const res = await axios.get(API);

  return res.data.filter(
    (item) => item.tipe === "Layanan Produk"
  );
};