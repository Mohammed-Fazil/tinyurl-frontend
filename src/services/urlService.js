import axios from "axios";

const TINYURL_API_URL = import.meta.env.VITE_TINYURL_API_URL;

const getAuthHeaders = () => {
    const token = localStorage.getItem("token");

    return {
        Authorization: `Bearer ${token}`
    };
};

export const createShortUrl = async (url) => {

    const response = await axios.post(
        `${TINYURL_API_URL}/api/urls`,
        {
            url
        },
        {
            headers: getAuthHeaders()
        }
    );

    return response.data;
};

export const getUserUrls = async () => {

    const response = await axios.get(
        `${TINYURL_API_URL}/api/urls`,
        {
            headers: getAuthHeaders()
        }
    );

    return response.data;
};

export const deleteUrl = async (id) => {

    await axios.delete(
        `${TINYURL_API_URL}/api/urls/${id}`,
        {
            headers: getAuthHeaders()
        }
    );
};