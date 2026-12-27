
import { logout } from "../../../api/user.api";
import type { UserType } from "../../../types/user.type";
import { type SetStateAction } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { cloudflare_url } from "../../../utils/cloudflarePublicURL";


type UserAccountIconProp = {
    user: UserType,
    setIsAccountDropdownOpen: React.Dispatch<SetStateAction<boolean>>
    isAccountDropdownOpen: boolean
    setIsProfileModalOpen: React.Dispatch<SetStateAction<boolean>>
    closeNotif: () => void
    closeDropdowns: () => void
}

function UserAccountIcon ({ 
    user,
    setIsAccountDropdownOpen,
    isAccountDropdownOpen,
    setIsProfileModalOpen,
    closeNotif,
    closeDropdowns
}: UserAccountIconProp) {

    console.log(user);

    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const handleLogout = useMutation({
        mutationFn: () => logout(), 
        onSuccess:  () => Promise.all([
            queryClient.invalidateQueries({ queryKey: ['user'] }),
            queryClient.invalidateQueries({ queryKey: ['order-placed-count'] }),
            navigate('/')
        ])
    }); 

    return (
        <div className="relative flex items-center gap-[0.5rem] ">
            <button onClick={()=>{
                setIsAccountDropdownOpen(open=>!open)
                closeNotif()
            }} className="flex items-center justify-center w-[2.5rem] h-[2.5rem] rounded-full bg-[#ff6b00] hover:bg-[#cc4c02] active:bg-[#ff6b00] shadow-lg border-2 border-transparent cursor-pointer transition-all duration-200 overflow-hidden">
                {user?.profile_url ? (
                    // add the url image from cloudinary or other cloud service provider later
                    <img src={`${cloudflare_url}${user.profile_url}`} alt="" className="w-full h-full object-cover"/>
                ):(
                    <span className="text-[16px] text-[#fff] font-bold leading-none">{user?.name.split('')[0]}</span>
                )}
            </button>

            {isAccountDropdownOpen && (
                <div className="fade-up absolute top-[2.75rem] right-0 bg-[#fff] border border-[#292929]/25 rounded-[10px] min-w-[150px] shadow-lg">
                    <div className="flex flex-col items-start p-[1rem] gap-[0.2rem] border-b border-[#292929]/25">
                        <span className="text-nowrap text-[#292929] text-[16px] font-bold leading-none">{user?.name}</span>
                        <span className="text-[#292929] text-[14px] leading-none opacity-50">{user?.email}</span>
                    </div>

                    <div className="flex flex-col items-start gap-[0.2rem] p-[0.5rem] border-b border-[#292929]/25">
                        <button 
                            onClick={() => {
                                setIsProfileModalOpen(true);
                                closeDropdowns();
                            }} 
                            className="flex items-start justify-start cursor-pointer hover:bg-[#f2f2f2] w-full p-[0.5rem] rounded-[5px]"
                        >
                            <span className="text-[14px] text-[#292929] font-bold leading-none">View profile</span>
                        </button>

                        {user?.role === 'admin' && (
                            <Link to="/admin/service" 
                                className="flex items-start justify-start cursor-pointer hover:bg-[#f2f2f2] w-full p-[0.5rem] rounded-[5px]"
                            >
                                <span className="text-[14px] text-[#292929] font-bold leading-none">Dashboard</span>
                            </Link>
                        )}

                        <button onClick={()=>handleLogout.mutate()} className="flex items-start justify-start cursor-pointer hover:bg-[#f2f2f2] w-full p-[0.5rem] rounded-[5px]">
                            <span className="text-[14px] text-[#292929] font-bold leading-none">Sign out</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default UserAccountIcon;