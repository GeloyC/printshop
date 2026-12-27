import { useState, useEffect, type SetStateAction } from "react";
import { cloudflare_url } from "../../../utils/cloudflarePublicURL";

type ProfilePictureProp = {
    profileUrl?: string,
    name?: string
    setProfileBlob: React.Dispatch<SetStateAction<File|null>>
    setProfilePreview: React.Dispatch<SetStateAction<string|null>>
    profileBlob: File|null
    profilePreview: string|null
}

function ProfilePicture ({
    profileUrl,
    name,
    setProfileBlob,
    setProfilePreview,
    profileBlob,
    profilePreview
}: ProfilePictureProp) {


    const handleImagePreview = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target?.files;
        if (!files) return;

        setProfileBlob(files[0]);
        setProfilePreview(URL.createObjectURL(files[0]));
    }

    useEffect(() => {
            if (!profileBlob) {
                setProfilePreview(null);
                return;
            }
    
            const previewURL = URL.createObjectURL(profileBlob);
            setProfilePreview(previewURL)
    
            return () => URL.revokeObjectURL(previewURL)
        }, [profileBlob]);

    return (
        <div className="flex flex-col w-full items-center gap-[0.5rem]">
            <div className="flex flex-col items-center justify-center size-[5rem] bg-[#e6e6e6] rounded-full overflow-hidden">
                {profileUrl
                    ? <img src={`${cloudflare_url}${profileUrl}`} />
                    : profilePreview 
                        ? (
                            <img 
                                src={profilePreview} 
                                alt='profile preview'
                                className="w-full h-full object-cover"
                            />
                        )
                        : (
                        <span className="text-2xl font-bold text-[#292929]">
                            {name?.split('')[0].toUpperCase()}
                        </span>
                    )
                }
            </div>

            <input 
                type="file" 
                name="profile_image" 
                id="profile_image"
                accept=".jpeg, .jpg, .png"
                hidden
                onChange={handleImagePreview}
            />

            <label 
                htmlFor="profile_image"
                className="border border-[#292929]/25 rounded-[10px] px-[0.5rem] cursor-pointer bg-[#f2f2f2] hover:bg-[#e6e6e6] active:bg-[#f2f2f2] transition-all duration-100"
            > 
                <span className="text-xs font-bold text-[#292929] leading-none">Upload Photo</span>
            </label>
        </div>
    )
}

export default ProfilePicture;