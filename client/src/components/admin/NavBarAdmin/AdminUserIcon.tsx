import { useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'

import { logout } from '../../../api/user.api'

// icons
import Account from '/src/assets/icon/account-admin.svg?react'
import Home from '/src/assets/icon/home.svg?react'
import Logout from '/src/assets/icon/logout.svg?react'
import Settings from '/src/assets/icon/settings.svg?react'
import type { SetStateAction } from 'react'
import type { UserType } from '../../../types/user.type'
import { cloudflare_url } from '../../../utils/cloudflarePublicURL'


type AdminUserIconProp = {
    dropdown: boolean,
    setDropdown: React.Dispatch<SetStateAction<boolean>>
    user: UserType | null | undefined
}


function AdminUserIcon ({
    dropdown,
    setDropdown,
    user,
}: AdminUserIconProp) {


    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const handleLogout = useMutation({
        mutationFn: async () => {
            await logout();
        }, 
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['user'] });
            navigate("/");
        }
    });

    return (
        <div className="relative flex items-center w-full h-full">
            <button onClick={()=>setDropdown(open=>!open)} title='Account' 
                className={`group flex items-center w-full h-full gap-[0.5rem] px-[1rem] hover:bg-[#292929]/10 active:bg-[#fafafa] cursor-pointer ${dropdown && 'bg-[#292929]/10'}`}
            >
                <div
                    className={`
                        flex items-center justify-center cursor-pointer opacity-75 group-hover:opacity-100 ${dropdown && 'opacity-100'} gap-[0.5rem] w-[2.5rem] h-[2.5rem] transition-all duration-200
                    `}
                >
                    {user?.profile_url ? (
                        <div className='flex size-[2rem] rounded-full overflow-hidden'>
                            <img src={`${cloudflare_url}${user?.profile_url}`} alt="" />
                        </div>
                    ):(
                        <Account className="size-5" color="#292929" />
                    )}
                </div>
                <span className="text-sm font-bold leading-none">{user?.name}</span>
            </button>

            {dropdown && (
                <>
                    <div onClick={()=>setDropdown(false)} className='fixed inset-0'/>
                    <div className={`fade-up absolute bottom-12 left-2 flex flex-col bg-[#fff] rounded-[10px] border border-[#292929]/15 shadow-lg`}>
                        <div className="flex flex-col items-start p-[1rem] gap-[0.2rem] border-b border-[#292929]/25">
                            <span className="text-nowrap text-[#292929] text-[16px] font-bold leading-none">{user?.name}</span>
                            <span className="text-[#292929] text-[14px] leading-none opacity-50">{user?.email}</span>
                        </div>

                        <div className='flex flex-col items-start p-[0.5rem]'>
                            <button className='flex items-center justify-between w-full gap-[0.5rem] p-[0.75rem] hover:bg-[#B1B2B5]/25 active:bg-[#f2f2f2] rounded-[5px] transparent-all duration-200 cursor-pointer'>
                                <span className='leading-none text-nowrap text-[#272727] text-[14px] font-bold'>Settings</span>
                                <Settings className='size-5' />
                            </button>
                            
                            <Link to="/" className='flex items-center justify-between w-full gap-[0.5rem] p-[0.75rem] hover:bg-[#B1B2B5]/25 active:bg-[#f2f2f2] rounded-[5px] transparent-all duration-200'>
                                <span className='leading-none text-nowrap text-[#272727] text-[14px] font-bold'>Go to Home</span>
                                <Home className="size-5" fill='#272727' />
                            </Link>

                            <button onClick={()=>handleLogout.mutate()} className='flex items-center justify-between w-full gap-[0.5rem] p-[0.75rem] hover:bg-[#B1B2B5]/25 active:bg-[#f2f2f2] rounded-[5px] transparent-all duration-200 cursor-pointer'>
                                <span className='leading-none text-nowrap text-[#ff0000] text-[14px] font-bold'>Logout</span>
                                <Logout className='size-5' color='#ff0000' />
                            </button>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}

export default AdminUserIcon;