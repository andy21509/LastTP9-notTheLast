import axios from "axios";

const API_URL = "https://api.jikan.moe/v4";

export const explosionDeAnimeUwU = async () => {
    const response = await axios.get(`${API_URL}/top/anime`);

    return response.data.data;
};

export const BUscarunanimeSIgma = async (query) => {
    const response = await axios.get(`${API_URL}/anime`, {
        params: {
            q: query
        }
    });

    return response.data.data;
};

export const NaaarutooooooIDID = async (id) => {
    const response = await axios.get(`${API_URL}/anime/${id}`);

    return response.data.data;
};
