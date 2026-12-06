import {
    createContext,
    useContext,
    useState,
    type SetStateAction
} from 'react'
import type { Notification } from '../types/notification.type'


type NotificationContextProp = {
    notifications: Notification[]
    setNotifications: React.Dispatch<SetStateAction<Notification[]>>
}

export const NotificationContext = createContext<NotificationContextProp|null>(null)

export function NotificationProvider ({ children }: {children:React.ReactNode}) {

    const [notifications, setNotifications] = useState<Notification[]>([])

    return (
        <NotificationContext.Provider value={{
            notifications,
            setNotifications
        }}>
            {children}
        </NotificationContext.Provider>
    )
}

export function useNotificationContext() {
    const notificationContext = useContext(NotificationContext);

    if (!notificationContext) {
        throw new Error('useNotificationContext must be within NotificationContextProvider')
    }

    return notificationContext;
}