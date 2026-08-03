import axios from "axios";

const API = "http://localhost:5000/api/page-templates";

export const getPageTemplates = async (menu) => {
  const res = await axios.get(API, {
    params: {
      menu,
    },
  });

  return res.data;
};