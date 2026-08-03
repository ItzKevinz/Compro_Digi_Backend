import axios from "axios";

export const getPageTemplates = () => {

    return axios.get("http://localhost:5000/api/page-templates");

};