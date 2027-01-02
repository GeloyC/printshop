import { useState, type SetStateAction } from "react";
import { useUserContext } from "../../../context/userContext";

//icon
import CloseIcon from '/src/assets/icon/close.svg?react'
import EditIcon from '/src/assets/icon/edit.svg?react';
import ChangePasswordIcon from '/src/assets/icon/change-password.svg?react';
import ArrowIcon from '/src/assets/icon/arrow-no-tail.svg?react';

// component
import ProfilePicture from "../../client/userProfile/ProfilePicture";
import ChangePassword from "../../client/userProfile/ChangePassword";

import { useUpdateProfile } from "../../../hooks/user.hooks";

type ProfileT = {
    name: string,
    email: string,
}

type ProfileEditT = {
    name: boolean,
    email: boolean,
}

type ProfileModalProp = {
    setIsProfileModalOpen: React.Dispatch<SetStateAction<boolean>>
}

function ProfileModal ({
    setIsProfileModalOpen
}: ProfileModalProp) {

    const { user } = useUserContext();

    const [profileBlob, setProfileBlob] = useState<File|null>(null)
    const [profilePreview, setProfilePreview] = useState<string|null>(null)

    const [profile, setProfile] = useState<ProfileT>({
        name: user?.name || '',
        email: user?.email || ''
    });

    const [isEditing, setIsEditing] = useState<ProfileEditT>({
        name: false,
        email: false,
    })  

    const [isChangePasswordOpen, setIsChangePasswordOpen] = useState<boolean>(false);


    const hasChanges = 
        profile.name !== user?.name ||
        profile.email !== user?.email ||
        profileBlob 


    const { mutate:updateProfile, isPending:updateProfileLoading } = useUpdateProfile();

    const handleUpdateProfile = () => {
        const formData = new FormData();
        try {
            if (profile.name !== user?.name) {
                formData.append('name', profile.name);
            }

            if (profile.email !== user?.email) {
                formData.append('email', profile.email);
            }

            if (profileBlob) {
                formData.append('profile_image', profileBlob)
            }

            updateProfile(formData);

            setIsEditing({ name: false, email: false })
        } catch (err) {
            console.log('err: ', err);
        }
    }

    return (
        <div className="fade-up relative flex flex-col items-center w-full h-full xl:w-[400px] xl:h-fit xl:rounded-[15px] bg-[#fafafa] p-[1.5rem] gap-[1rem] z-60">
            <button onClick={()=>setIsProfileModalOpen(false)} className="absolute top-3 right-3 cursor-pointer flex rounded-full hover:bg-[#e6e6e6]">
                <CloseIcon className="size-6" />
            </button>
            
            <span className="text-xl text-[#292929] font-bold leading-none">Profile</span>

            <div className="flex flex-col items-center justify-start gap-[0.5rem] w-full h-full xl:h-fit">

                {!isChangePasswordOpen ? (
                    <>
                        <ProfilePicture
                            profileUrl={user?.profile_url}
                            name={user?.name}
                            setProfileBlob={setProfileBlob}
                            setProfilePreview={setProfilePreview}
                            profileBlob={profileBlob}
                            profilePreview={profilePreview}
                        />

                        <div className={`flex flex-col w-full rounded-[10px] p-[0.5rem] ${!isEditing.name && 'hover:bg-[#e6e6e6]'} transition-all duration-100`}>
                            <span className="text-xs font-bold text-[#404040] cursor-default">{isEditing.name ? 'Update Name' : 'Name'}</span>
                            <div className="flex items-center justify-between w-full rounded-[10px] gap-[0.5rem]">
                                
                                {isEditing.name ? (
                                    <>
                                        <input 
                                            type="text" 
                                            value={profile.name} 
                                            onChange={(e) =>
                                                setProfile(prev => ({
                                                    ...prev,
                                                    name: e.target.value
                                                })
                                            )}
                                            className={`
                                                outline-none text-sm text-[#292929] font-bold w-full bg-[#f2f2f2]
                                                ${isEditing.name 
                                                    && 'p-[0.5rem] border border-[#292929]/15 rounded-[10px] focus:border-[#292929]/50 mt-[0.3rem]' 
                                                }
                                            `}
                                        />
                                        <button 
                                            onClick={() => {
                                                setIsEditing(prev => ({
                                                    ...prev,
                                                    name: false
                                                }));
                                                setProfile(prev => ({
                                                    ...prev,
                                                    name: user?.name ?? prev?.name
                                                }));
                                            }}
                                            className="flex cursor-pointer opacity-50 hover:opacity-100 active:opacity-50"
                                        >
                                            <CloseIcon className="size-5" />
                                        </button>
                                    </>
                                ): (
                                    <>
                                        <span className="text-sm text-[#292929] font-bold">{user?.name}</span>

                                        <button 
                                            onClick={() => 
                                                setIsEditing(prev => ({
                                                    ...prev,
                                                    name: true
                                                })
                                            )}
                                            className="flex cursor-pointer opacity-50 hover:opacity-100 active:opacity-50"
                                        >
                                            <EditIcon className="size-4" />
                                        </button>
                                    </>
                                )}

                                
                            </div>
                        </div>

                        <div className={`flex flex-col w-full rounded-[10px] p-[0.5rem] ${!isEditing.email && 'hover:bg-[#e6e6e6]'} box-border transition-all duration-100`}>
                            <span className="text-xs font-bold text-[#404040] cursor-default">{isEditing.email ? 'Update Email' : 'Email'}</span>
                            <div className="flex items-center justify-between w-full rounded-[10px] gap-[0.5rem]">

                                {isEditing.email ? (
                                    <>
                                        <input 
                                            type="email" 
                                            value={profile.email} 
                                            onChange={(e) => 
                                                setProfile(prev => ({
                                                    ...prev,
                                                    email: e.target.value
                                                })
                                            )}
                                            className={`
                                                outline-none text-sm text-[#292929] font-bold w-full bg-[#f2f2f2]
                                                ${isEditing.email 
                                                    && 'p-[0.5rem] border border-[#292929]/15 rounded-[10px] focus:border-[#292929]/50 mt-[0.3rem]' 
                                                }
                                            `}
                                        />

                                        <button 
                                            onClick={() => 
                                                setIsEditing(prev => ({
                                                    ...prev,
                                                    email: false
                                                })
                                            )}
                                            type="button"
                                            className="flex cursor-pointer opacity-50 hover:opacity-100 active:opacity-50"
                                        >
                                            <CloseIcon className="size-5" />
                                        </button>
                                    </>
                                ):(
                                    <>
                                        <span className="text-sm text-[#292929] font-bold">{user?.email}</span>

                                        <button 
                                            onClick={() => {
                                                setIsEditing(prev => ({
                                                    ...prev,
                                                    email: true
                                                }));
                                                setProfile(prev => ({
                                                    ...prev,
                                                    email: user?.email ?? prev?.email
                                                }));
                                            }}
                                            type="button" 
                                            className="flex cursor-pointer opacity-50 hover:opacity-100 active:opacity-50"
                                        >
                                            <EditIcon className="size-4" />
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col w-full">
                            {/* <span className="text-xs font-bold text-[#292929]">Password</span> */}
                            <button onClick={()=>setIsChangePasswordOpen(true)} className="flex items-center w-full cursor-pointer gap-[0.5rem] p-[0.5rem] hover:bg-[#f2f2f2] active:bg-[#e6e6e6] rounded-[10px] transition-all duration-100">
                                <ChangePasswordIcon className="size-5" color="#404040"/>
                                <span className="text-sm text-[#404040] text-left font-bold w-full">Change Password</span>
                                <ArrowIcon className="size-5 -rotate-180" />
                            </button>
                        </div>

                        <div className="flex w-full justify-end items-center mt-[1rem]">
                            <button 
                                disabled={!hasChanges}
                                onClick={handleUpdateProfile}
                                className={`flex p-[0.75rem] xl:w-fit rounded-full bg-[#292929] ${hasChanges ? 'hover:bg-[#141414] active:bg-[#292929]' : 'opacity-50'} px-[1rem] cursor-pointer`}
                            >
                                <span className="text-sm text-[#fafafa] leading-none">
                                    {updateProfileLoading
                                        ? 'Saving...' 
                                        : 'Save'
                                    }
                                </span>
                            </button>
                        </div>
                    </>
                ):(
                    <ChangePassword 
                        cancelChangePassword={() => setIsChangePasswordOpen(false)}
                    />
                )}

            </div>
        </div>
    )
}

export default ProfileModal;