import axios from "axios";

const API_URL = "https://api.kanye.rest";

export const getFrase = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};