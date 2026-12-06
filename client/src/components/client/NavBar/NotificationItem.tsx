
import { type SetStateAction } from 'react'
import { useState } from 'react';

// icons
import Dots from '/src/assets/icon/dots.svg?react'
import MarkAsRead from '/src/assets/icon/seen.svg?react'
import Delete from '/src/assets/icon/delete_v2.svg?react'
import type { Notification } from '../../../types/notification.type'
import { Link } from 'react-router-dom'
import { useDeleteNotification, useMarkAsReadNotification } from '../../../hooks/notifications/notification.hook'
import { useUserContext } from '../../../context/userContext'



type NotificationItemProp = {
    itemDropdownId: string|null,
    setItemDropdownId: React.Dispatch<SetStateAction<string|null>> // change the type to string later for id
    handleCloseDropdowns: () => void,
    notification: Notification
}

function NotificationItem ({
    itemDropdownId,
    setItemDropdownId,
    handleCloseDropdowns,
    notification
}: NotificationItemProp) {

    const [dropDownOpen, setDropDownOpen] = useState<boolean>(false);

    const { user } = useUserContext();
    const { mutate: handleMarkAsRead } = useMarkAsReadNotification(user?.id);
    const { mutate: handleDeleteNotification} = useDeleteNotification(user?.id);
    
    const handleOpenDropdown = (id: string) => {
        setDropDownOpen(open => !open);
        setItemDropdownId(id);
    }
    const isRead = notification.is_read === true; 
    

    return (
        <div className='relative flex'>
            <div className='grid grid-cols-[1fr_8fr] py-[0.3rem] items-start w-full hover:bg-[#f2f2f2] cursor-pointer '>
                <div className='flex items-center justify-center w-full p-[0.5rem]'>
                    <div className='w-[2rem] h-[2rem] bg-[#404040]'>
                        ...
                    </div>
                </div>

                <div className='relative flex items-start w-full p-[0.5rem]'>
                    <div className='flex flex-col items-start w-full gap-[0.3rem]'>
                        <span className={`text-md ${isRead ? 'text-[#292929]' : 'text-[#ff6b00] font-bold'} text-wrap leading-none`}>{notification.title}</span>
                        <Link 
                            to={notification.target_url} 
                            onClick={() => {
                                handleMarkAsRead(notification.id);
                                handleCloseDropdowns();
                                setDropDownOpen(false);
                            }} 
                            className='text-sm text-[#292929] text-wrap leading-none opacity-75 hover:opacity-100 hover:underline'
                            >
                            {notification.message}
                        </Link>
                        <span className='text-[12px] text-[#292929]/50'>{notification.created_at}</span>
                    </div>

                    <button onClick={()=>handleOpenDropdown(notification.id)} className='flex p-[0.3rem] cursor-pointer rounded-full hover:bg-[#B1B2B5]/35 active:bg-[#f2f2f2] transition-all duration-200'>
                        <Dots className="size-4" />
                    </button>

                </div>
            </div>

            {dropDownOpen && itemDropdownId === notification.id && (
                <div className='absolute top-4 right-7 flex flex-col w-[200px] py-[0.3rem] bg-[#fff] border border-[#404040]/15 overflow-hidden rounded-[5px] shadow-lg z-30'>
                    <button 
                        onClick={()=>{
                            handleMarkAsRead(notification.id);
                            setDropDownOpen(false);
                        }} 
                        className='flex items-center w-full p-[0.5rem] gap-[0.3rem] bg-[#fff] hover:bg-[#f2f2f2] active:bg-[#fff] cursor-pointer'
                    >
                        <MarkAsRead className='size-4 opacity-80' />
                        <span className='text-[14px] text-[#292929] font-bold leading-none'>Mark as read</span>
                    </button>
                    <button 
                        onClick={()=>{
                            handleDeleteNotification(notification.id);
                            setDropDownOpen(false);
                        }}
                        className='flex items-center w-full p-[0.5rem] gap-[0.3rem] bg-[#fff] hover:bg-[#f2f2f2] active:bg-[#fff] cursor-pointer'
                    >
                        <Delete className='size-4 opacity-80' />
                        <span className='text-[14px] text-[#292929] font-bold leading-none'>Delete</span>
                    </button>
                </div>  
            )}
        </div>
    )
}

export default NotificationItem;
