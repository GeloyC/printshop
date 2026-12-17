import { useState } from 'react';
import type { SetStateAction } from 'react';
import Check from '/src/assets/icon/check.svg?react'

type extensionType = { extension: string }

type FileRequirementProp = {
    acceptedFiles: extensionType[],
    setAcceptedFiles: React.Dispatch<SetStateAction<extensionType[]>>
    isEditing: boolean
}

function SSFileRequirement ({ acceptedFiles, setAcceptedFiles, isEditing }: FileRequirementProp) {

    const fileExtensions = [
        { extension: '.jpeg' },
        { extension: '.jpg' },
        { extension: '.png' },
        { extension: '.pdf' },
        { extension: '.docx' },
    ];

    const [extensions, setExtensions] = useState<extensionType[]>(fileExtensions)

    const handleSelectExtension = (extension: string) => {
        setAcceptedFiles(exts => 
            exts.some(ext => ext.extension === extension)
                ? exts.filter(ext => ext.extension !== extension)
                : [...exts, { extension: extension }]
        )
    }

    
    


    return (
        <div className="flex flex-col w-full gap-[1rem]">
            <div className='flex flex-col gap-[0.5rem] w-full'>
                <div className="flex items-center gap-[0.5rem]">
                    <div className="flex items-center justify-center size-5 rounded-full bg-[#404040]">
                        <span className="text-xs font-bold text-[#fafafa]">2</span>
                    </div>
                    <span className="text-md font-bold text-[#292929]">File Requirements</span>
                </div>
                <span className='text-[14px] leading-none opacity-75'>Select the type of file that users are allowed to upload when availing this service. This will prevent user from uploading unnecessary file/s.</span>
            </div>

            <div className={`flex flex-wrap items-center justify-start w-full gap-[0.2rem] ${!isEditing && 'opacity-50'}`}>
                {extensions.map(ext => {
                    const selected = acceptedFiles.some(
                        file => file.extension === ext.extension
                    );
                    
                    return (
                        <label htmlFor={`file_${ext.extension}`} key={ext.extension}
                        className={`flex items-center px-[1rem] h-[2.5rem] border-2 ${selected ? 'border-[#292929] bg-[#292929]' : 'border-[#292929] bg-[#fafafa]'} rounded-full ${isEditing && 'cursor-pointer'}`}>
                            <input 
                                type="checkbox" 
                                name={`file_${ext.extension}`} 
                                id={`file_${ext.extension}`} 
                                hidden
                                checked={selected}
                                disabled={!isEditing}
                                onChange={()=>handleSelectExtension(ext.extension)}
                            />
                            
                            <span className={`text-sm ${selected ? 'text-[#fafafa]' : 'text-[#292929]'} font-bold leading-none`}>{ext.extension}</span>
                        </label>
                    )}
                )}
            </div>
        </div>
    )
}

export default SSFileRequirement;