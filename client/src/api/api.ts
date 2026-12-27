
import axios from "axios";
import { queryClient } from "../lib/queryClient";

const api = axios.create({
    baseURL: 'http://localhost:8000',
    withCredentials: true,
    // withXSRFToken: true,
    // headers: {
    //     Accept: 'application/json',
    // }
});

api.interceptors.response.use(
    response => {
        const expiresAt = response.headers['x-session-expires-at'];

        if (expiresAt) {
            queryClient.setQueryData(['sessionExpiresAt'], expiresAt)
        }

        return response;
    },
    error => {
        if (error.response?.status === 401) {
            queryClient.setQueryData(['user'], null);
            queryClient.setQueryData(["sessionExpiresAt"], null);
        }

        return Promise.reject(error);
    }
);

export default api;