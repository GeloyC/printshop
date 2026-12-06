import api from "./api";

export async function getUserNotifications () {
    const response = await api.get('/api/notifications');
    return response.data;
}


export async function markAsReadNotifcation (id: string) {
    const response = await api.patch(`/api/notification/${id}/mark-as-read`);
    return response.data;
}


export async function deleteNotification (id: string) {
    const response = await api.delete(`/api/notification/${id}`);
    return response.data;
}