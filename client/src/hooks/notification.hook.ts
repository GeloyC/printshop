import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { 
    deleteNotification, 
    getUserNotifications, 
    markAsReadNotifcation 
} from "../api/notification.api";



export const useGetUserNotifications = (user_id: string|undefined) => {

    return useQuery({
        queryKey: ['notifications', user_id],
        queryFn: () => getUserNotifications(),
        enabled: !!user_id
    });
}


export const useMarkAsReadNotification = (user_id: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => markAsReadNotifcation(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications', user_id] })
        }
    });
}


export const useDeleteNotification = (user_id: string) => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => deleteNotification(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['notifications', user_id] });
        } 
    });
}