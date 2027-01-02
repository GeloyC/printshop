
import { useState, type SetStateAction } from 'react'

// icons
import NotificationIcon from '/src/assets/icon/notification_2.svg?react'
import Arrow from '/src/assets/icon/arrow-no-tail.svg?react'
import NotificationItem from './NotificationItem';
import { useGetUserNotifications } from '../../../hooks/notification.hook';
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
        <div className='relative flex w-full'>
            <button className="relative group flex items-center justify-center size-[2.5rem] hover:bg-[#ffdca3] active:bg-transparent rounded-[10px] cursor-pointer transition-all duration-100"
                onClick={()=>{
                    setIsNotifDropdownOpen(open=>!open)
                    setItemDropdownId(null)
                    closeAccount()
                }}
            >
                <NotificationIcon className="size-6" />

                <div className='absolute bottom-0 right-0 flex items-center justify-center bg-[#fff] rounded-full border border-[#B1B2B5] group-hover:bg-[#fafafa] group-active:bg-[#f2f2f2]'>
                    <Arrow className={`size-4 ${isNotifDropdownOpen ? 'rotate-90' : '-rotate-90'}`} />
                </div>

                {unreadNotificationCount >= 1 && (
                    <div className='absolute bottom-2 left-4 xl:bottom-6 xl:left-6 size-[1.2rem] flex items-center justify-center bg-[#ff6b00] rounded-full'>
                        <span className='text-[#fff] text-[12px] font-bold leading-none'>{unreadNotificationCount}</span>
                    </div>
                )}
            </button>

            {isNotifDropdownOpen && (
                <>
                    <div onClick={() => setIsNotifDropdownOpen(false)} className='fixed inset-0 lock-scrolling' />
                    <div className='fade-up fixed top-0 xl:absolute xl:top-[2.75rem] right-0 flex flex-col w-full h-[100dvh] xl:h-fit xl:w-[400px] xl:rounded-[5px] bg-[#fff] border border-[#404040]/25 shadow-lg z-20'>
                        <div className='flex items-center justify-center w-full border-b border-[#404040]/25 h-[3rem]'>
                            <span className='text-lg xl:text-sm text-[#292929] font-bold leading-none'>Notification</span>
                        </div>

                        <div className='flex flex-col bg-[#fff] rounded-b-[10px] w-full'>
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
                </>
            )}
        </div>
        
    )
}

export default NotificationButton