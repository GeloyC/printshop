
import { useState, type SetStateAction } from 'react'

// icons
import NotificationIcon from '/src/assets/icon/notification_2.svg?react'
import Arrow from '/src/assets/icon/arrow-no-tail.svg?react'
import NotificationItem from './NotificationItem';
import { useGetUserNotifications } from '../../../hooks/notifications/notification.hook';
import { useUserContext } from '../../../context/userContext';
import type { Notification } from '../../../types/notification.type';

type NotificationButtonProp = {
    isNotifDropdownOpen: boolean,
    setIsNotifDropdownOpen: React.Dispatch<SetStateAction<boolean>>,
    handleCloseDropdowns: () => void,
    closeAccount: () => void
}

function NotificationButton ({
    isNotifDropdownOpen,
    setIsNotifDropdownOpen,
    handleCloseDropdowns,
    closeAccount
}:NotificationButtonProp) {

    const { user } = useUserContext();
    const [itemDropdownId, setItemDropdownId] = useState<string|null>(null) // change this to id later
    
    const { 
        data: notificationData = [], 
        isLoading:isNotificationsLoading 
    } = useGetUserNotifications(user?.id);

    const unreadNotificationCount = notificationData.filter((notif: Notification) => notif.is_read === false).length;

    return (
        <div className='relative'>
            <button className="relative group flex items-center justify-center w-[2.5rem] h-[2.5rem] bg-[#f2f2f2] active:bg-[#f2f2f2] rounded-[10px] border border-[#292929]/50 shadow-lg cursor-pointer"
                onClick={()=>{
                    setIsNotifDropdownOpen(open=>!open)
                    setItemDropdownId(null)
                    closeAccount()
                }}
            >
                <NotificationIcon className="size-6" />

                <div className='absolute -bottom-1 -right-1 flex items-center justify-center bg-[#fff] rounded-full border border-[#B1B2B5] group-hover:bg-[#B1B2B5] group-active:bg-[#f2f2f2]'>
                    <Arrow className={`size-4 ${isNotifDropdownOpen ? 'rotate-90' : '-rotate-90'}`} />
                </div>

                {unreadNotificationCount >= 1 && (
                    <div className='absolute -top-1 -left-1 h-[1.2rem] w-[1.2rem] flex items-center justify-center bg-[#ff6b00] border-2 border-[#fff] rounded-full'>
                        <span className='text-[#fff] text-[12px] font-bold leading-none'>{unreadNotificationCount}</span>
                    </div>
                )}
            </button>

            {isNotifDropdownOpen && (
                <div className='fade-up absolute top-[2.75rem] right-0 flex flex-col w-[400px] h-auto rounded-[5px] bg-[#fff] border border-[#404040]/25 shadow-lg'>
                    <div className='flex w-full border-b border-[#404040]/25 p-[0.5rem]'>
                        <span className='text-[14px] text-[#292929] font-bold leading-none'>Notification</span>
                    </div>

                    <div className='flex flex-col bg-[#fff] rounded-b-[10px]'>
                        {/* add items here */}
                        {notificationData.map((notification: Notification) => (
                            <NotificationItem 
                                itemDropdownId={itemDropdownId}
                                setItemDropdownId={setItemDropdownId}
                                handleCloseDropdowns={handleCloseDropdowns}
                                notification={notification}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
        
    )
}

export default NotificationButton