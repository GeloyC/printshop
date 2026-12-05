import api from "./api";

export async function getUserNotifications () {
    const response = await api.get('/api/notifications');
    return response.data;
}