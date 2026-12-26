import { useState, type SetStateAction } from "react";
import { useUserContext } from "../../../context/userContext";
import { cloudflare_url } from "../../../utils/cloudflarePublicURL";

//icon
import CloseIcon from '/src/assets/icon/close.svg?react'
import EditIcon from '/src/assets/icon/edit.svg?react';

type ProfileModalProp = {
    setIsProfileModalOpen: React.Dispatch<SetStateAction<boolean>>
}

function ProfileModal ({
    setIsProfileModalOpen
}: ProfileModalProp) {

    const { user } = useUserContext();

    const [name, setName] = useState<string>(user.name);
    const [email, setEmail] = useState<string>(user.email);

    return (
        <div className="fade-up relative flex flex-col items-center w-[500px] rounded-[15px] bg-[#fafafa] p-[2rem] gap-[1rem]">
            <button onClick={()=>setIsProfileModalOpen(false)} className="absolute top-3 right-3 cursor-pointer flex rounded-full hover:bg-[#e6e6e6]">
                <CloseIcon className="size-6" />
            </button>
            
            <span className="text-xl text-[#292929] font-bold leading-none">Profile</span>

            <div className="flex flex-col items-center gap-[0.5rem] w-full">

                    <div className="flex items-center justify-center size-[5rem] bg-[#e6e6e6] rounded-full mb-[1rem]">
                        {user.profile_url
                            ? <img src={`${cloudflare_url}${user.profile_url}`} />
                            : (
                                <span className="text-2xl font-bold text-[#292929]">
                                    {user.name.split('')[0].toUpperCase()}
                                </span>
                            )
                        }
                    </div>

                <div className="flex flex-col w-full p-[0.5rem] hover:bg-[#f2f2f2] rounded-[10px]">
                    <span className="text-xs font-bold text-[#404040] cursor-default">Name</span>
                    <div className="flex items-center justify-between w-full rounded-[10px]">
                        <span className="text-sm text-[#292929] font-bold">{user.name}</span>
                        
                        <button className="flex cursor-pointer opacity-50 hover:opacity-100 active:opacity-50">
                            <EditIcon className="size-4" />
                        </button>
                    </div>
                </div>

                <div className="flex flex-col w-full p-[0.5rem] hover:bg-[#f2f2f2] rounded-[10px]">
                    <span className="text-xs font-bold text-[#404040] cursor-default">Email</span>
                    <div className="flex items-center justify-between w-full rounded-[10px]">
                        <span className="text-sm text-[#292929] font-bold">{user.email}</span>
                        <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                        
                        <button className="flex cursor-pointer opacity-50 hover:opacity-100 active:opacity-50">
                            <EditIcon className="size-4" />
                        </button>
                    </div>
                </div>

                <div className="flex flex-col w-full p-[0.5rem]">
                    <span className="text-xs font-bold text-[#292929]">Password</span>
                    <button className="flex items-center w-full  cursor-pointer">
                        <span className="text-sm text-[#292929] font-bold">Change Password</span>
                    </button>
                </div>

                {/* {user.created_at} */}
            </div>
        </div>
    )
}

export default ProfileModal;