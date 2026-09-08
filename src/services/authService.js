import axios from "axios";

const AUTH_API_URL = import.meta.env.VITE_AUTH_API_URL;

export const login = async (username, password) => {
    const response = await axios.post(
        `${AUTH_API_URL}/api/auth/login`,
        {
            username,
            password
        }
    );

    return response.data;
};

export const register = async (
    username,
    email,
    fullName,
    password
) => {
    const response = await axios.post(
        `${AUTH_API_URL}/api/auth/register`,
        {
            username,
            email,
            fullName,
            password
        }
    );

    return response.data;
};