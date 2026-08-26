import axios from "axios";

const API_URL = "https://api.jikan.moe/v4";

export const obtenerAnimes = async () => {
    const response = await axios.get(`${API_URL}/anime`);

    return response.data.data;
};

export const buscarAnimes = async (query) => {
    const response = await axios.get(`${API_URL}/anime`, {
        params: {
            q: query
        }
    });

    return response.data.data;
};

//no funciona en react native