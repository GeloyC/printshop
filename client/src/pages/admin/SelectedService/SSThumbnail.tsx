
import { useState } from 'react';

// icons
import ImageIcon from '/src/assets/icon/image.svg?react'

import { cloudflare_url } from '../../../utils/cloudflarePublicURL';
import type { SetStateAction } from 'react';

type SSThumbnailProp = {
    currentImage: string
    isEditing: boolean
    setNewThumbnail: React.Dispatch<SetStateAction<File|null>>
    setThumbnailPreview: React.Dispatch<SetStateAction<string>>
}

function SSThumbnail ({
    currentImage,
    isEditing,
    setNewThumbnail,
    setThumbnailPreview
}: SSThumbnailProp) {

    const [newImagePrev, setNewImagePrev] = useState<string>('');

    const handlePreviewImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        try {

            const file = e.target.files?.[0];
            if (!file) return;

            const preview = URL.createObjectURL(file);
            console.log(preview);

            setNewImagePrev(preview);
            setThumbnailPreview(preview)

            setNewThumbnail(file);
            
        } catch (err) {
            console.error('error viewing image: ', err);
        }
    }



    return (
        <section className="flex flex-col w-full gap-[1rem]">
            <div className='flex flex-col'>
                <div className="flex items-center gap-[0.5rem]">
                    <div className="flex items-center justify-center size-5 rounded-full bg-[#404040]">
                        <span className="text-xs font-bold text-[#fafafa]">4</span>
                    </div>
                    <span className="text-md font-bold text-[#292929]">Thumbnail</span>
                </div>
                <span className="text-[14px] opacity-75">Add a short description here. State why thumbnail is important</span>
            </div>
            
            {!newImagePrev ? (
                <div className="flex items-center justify-center overflow-hidden h-[350px] bg-[#fafafa] rounded-[5px]">
                    <img src={`${cloudflare_url}${currentImage}`} alt="" className={`object-contain w-full h-full`} />
                </div>
            ):(
                <div className="flex items-center justify-center overflow-hidden h-[200px] bg-[#fafafa] rounded-[5px] border-2 border-[#292929]/25">
                    <img src={`${newImagePrev}`} alt="" className={`object-contain w-full h-full`} />
                </div>
            )}

            {isEditing && (
                <>
                    <input type="file" id="service_thumbnail" 
                        accept={'.png, .jpeg, .jpg'} 
                        hidden 
                        onChange={handlePreviewImage}
                    />
                    <label htmlFor='service_thumbnail' 
                    className="flex items-center justify-center py-[0.75rem] gap-[0.5rem] w-full bg-[#292929] hover:bg-[#292929]/90 active:bg-[#292929] rounded-[10px] transition-all duration-100 cursor-pointer">
                        <ImageIcon className="size-5" color="#fff"/>
                        <span className="text-sm font-bold text-[#fff]">Replace image</span>
                    </label>
                </>
            )}
        </section>
    )
}

export default SSThumbnail;