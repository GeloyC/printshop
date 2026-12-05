import { useQuery } from "@tanstack/react-query";
import { getUserNotifications } from "../../api/notification.api";


export const useGetUserNotifications = (user_id: string) => {

    return useQuery({
        queryKey: ['notifications', user_id],
        queryFn: getUserNotifications,
        enabled: !!user_id
    });
}