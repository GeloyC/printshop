import { useEffect, useState } from 'react';
import type { SetStateAction } from 'react';
import Check from '/src/assets/icon/check.svg?react'

type extensionType = { extension: string }

type FileRequirementProp = {
    acceptedFiles: extensionType[],
    setAcceptedFiles: React.Dispatch<SetStateAction<extensionType[]>>
    setIsAcceptedFilesSelected: React.Dispatch<SetStateAction<boolean>>
    setIsConfigurationFinished: React.Dispatch<SetStateAction<boolean>>
    goBack: ()=>void
}

function CSFileRequirement ({ 
    acceptedFiles, 
    setAcceptedFiles,
    setIsAcceptedFilesSelected,
    setIsConfigurationFinished,
    goBack
}: FileRequirementProp) {

    const fileExtensions = [
        { extension: '.jpeg' },
        { extension: '.jpg' },
        { extension: '.png' },
        { extension: '.pdf' },
        { extension: '.docx' },
    ];




    const handleSelectExtension = (extension: string) => {
        setAcceptedFiles(exts => 
            exts.some(ext => ext.extension === extension)
                ? exts.filter(ext => ext.extension !== extension)
                : [...exts, { extension: extension }]
        )
    }

    
    const isDisabled = acceptedFiles.length === 0;
    const handleProceedToNextStep = () => {
        if (!isDisabled) {
            setIsAcceptedFilesSelected(true);
            setIsConfigurationFinished(false);
        }
    }



    return (
        <div className="flex flex-col w-[500px] gap-[1.5rem]">
            <div className='flex flex-col gap-[1rem] w-full'>
                <span className="text-lg text-[#292929] font-bold leading-none">Accepted file/s</span>
                <span className='text-sm leading-none opacity-75'>Select the type of file that users are allowed to upload when availing this service. This will prevent user from uploading unnecessary file/s.</span>
            </div>

            <div className="flex flex-wrap items-center justify-start w-full gap-[0.2rem]">
                {fileExtensions.map(ext => {
                    const selected = acceptedFiles.some(
                        file => file.extension === ext.extension
                    );
                    return (
                    <label 
                        key={ext.extension}
                        htmlFor={`file_${ext.extension}`} 
                        className={`flex items-center px-[1rem] gap-[0.5rem] h-[2.5rem] border-2 border-[#292929] ${selected ? 'bg-[#292929]' : 'bg-[#fafafa]'} rounded-full cursor-pointer`}
                    >
                        <input 
                            type="checkbox" 
                            name={`file_${ext.extension}`} 
                            id={`file_${ext.extension}`} 
                            hidden
                            checked={selected}
                            onChange={()=>handleSelectExtension(ext.extension)}
                        />
                        <span 
                            className={`text-[14px] ${selected ? 'text-[#fafafa]' : 'text-[#292929]'} font-bold leading-none`}
                            >
                            {ext.extension}
                        </span>
                        {/* {selected && <Check className="size-5" color="#fafafa" /> } */}
                    </label>
                )})}
            </div>

            <div className='flex items-center justify-end w-full gap-[0.5rem] mt-[1rem]'>
                <button 
                    type="button"
                    onClick={goBack}
                    className='flex justify-center p-[0.75rem] rounded-[10px] bg-[#f2f2f2] hover:bg-[#e6e6e6] active:bg-[#f2f2f2] cursor-pointer transition-all duration-100'
                >
                    <span className="text-sm text-[#292929] font-bold leading-tight">Go back</span>
                </button>
                <button 
                    disabled={isDisabled}
                    onClick={handleProceedToNextStep}
                    className={`flex justify-center p-[0.75rem] min-w-[100px] bg-[#ff6b00] rounded-[10px] ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#cc4c02] active:bg-[#ff6b00] cursor-pointer'} transition-all duration-100`}
                >
                    <span className='text-sm text-[#fafafa] font-bold leading-tight'>Proceed</span>
                </button>
            </div>
        </div>
    )
}

export default CSFileRequirement;