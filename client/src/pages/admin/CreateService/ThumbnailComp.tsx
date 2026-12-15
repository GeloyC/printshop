// icon
import { useEffect, type SetStateAction } from 'react';
import Upload from '/src/assets/icon/upload.svg?react'
import type { UseMutateFunction } from '@tanstack/react-query';

// icon
import LoadingSpinner from '../../../components/ui/LoadingSpinner/LoadingSpinner';


interface ThumbnailCompProp {
    thumbnailPrev: string
    thumbnailBlob: File | null
    setThumbnailBlob: React.Dispatch<SetStateAction<File|null>>
    setThumbnailPrev: React.Dispatch<SetStateAction<string>>
    setIsThumbnailUploaded: React.Dispatch<SetStateAction<boolean>>
    handleCreateService: UseMutateFunction
    isPending: boolean
    goBack: () => void
}

function ThumbnailComp ({ 
    thumbnailPrev,
    thumbnailBlob,
    setThumbnailBlob, 
    setThumbnailPrev,
    setIsThumbnailUploaded,
    handleCreateService,
    isPending,
    goBack
}: ThumbnailCompProp) {

    const handleReadThumbnail = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.currentTarget.files?.[0];
        if (!file) return;

        setThumbnailBlob(file);
    }

    useEffect(() => {
        if (!thumbnailBlob) {
            setThumbnailPrev('');
            return;
        }

        const previewURL = URL.createObjectURL(thumbnailBlob);
        setThumbnailPrev(previewURL)

        return () => URL.revokeObjectURL(previewURL)
    }, [thumbnailBlob]);

    const isDisabled = !thumbnailBlob && !thumbnailPrev;

    const handleProceedToNextStep = () => {
        if (isDisabled || isPending) return;

        // setIsThumbnailUploaded(true);
        handleCreateService();
    }


    return (
        <div className="flex flex-col w-[500px] gap-[1rem]">

            <div className='flex flex-col'>
                <span className="text-[16px] font-bold">Thumbnail</span>
                <span className="text-[14px] opacity-75">Add a short description here. State why thumbnail is important</span>
            </div>

            <div className={`relative flex items-center justify-center w-full rounded-[10px] ${thumbnailPrev ? 'h-[325px]' : 'h-[325px]'} gap-1 overflow-hidden`}>

                <input type="file" name="thumbnail" id="thumbnail" 
                    onChange={handleReadThumbnail}
                    accept=".png, .jpg, .jpeg" 
                    hidden
                />

                {thumbnailPrev ? (
                    <div className='group relative flex w-full h-full'>
                        <button onClick={()=>setThumbnailPrev('')} 
                            className='absolute bottom-4 left-4 opacity-25 group-hover:opacity-100 bg-[#fafafa] hover:bg-[#f2f2f2] active:bg-[#fafafa] rounded-[10px] border border-[#292929]/50 p-[0.2rem] px-[0.75rem] transition-all duration-100 cursor-pointer z-10'
                        >
                            <span className='text-[14px] text-[#292929] font-bold leading-none'>Change</span>
                        </button>
                        
                        <div className='absolute inset-0 bg-transparent group-hover:bg-[#292929]/25' />

                        <img 
                            src={thumbnailPrev} 
                            alt="thumbnail preview" 
                            className={`object-contain w-full h-full`}
                        />
                    </div>
                ):(
                    <div className='flex flex-col items-center justify-center gap-1 w-full h-full border-2 border-dashed border-[#292929]/25 rounded-[10px]'>
                        {/* <Upload className='size-20 p-[0.5rem] opacity-75' color='#292929'/> */}
                        <div className='flex flex-col items-center gap-[1rem]'>
                            <span className='text-sm font-bold text-[#292929] opacity-75'>Choose an Image for your thumbnail</span>

                            <label htmlFor="thumbnail"
                            className='flex items-center bg-[#f2f2f2] hover:bg-[#e6e6e6] active:bg-[#f2f2f2] rounded-[10px] p-[0.5rem] px-[0.75rem] gap-[0.5rem] cursor-pointer border border-[#292929]/50 transition-all duration-100'>
                                {/* <Upload className="size-5" color='#292929' /> */}
                                <span className='text-sm font-bold text-[#292929] leading-none opacity-75'>Upload Image</span>
                            </label>
                        </div>
                    </div>
                )}
            </div>

            <div className='flex items-center justify-end w-full gap-[0.3rem]'>
                <button 
                    type="button"
                    onClick={goBack}
                    disabled={isPending}
                    className='flex justify-center p-[0.75rem] rounded-[10px] bg-[#f2f2f2] hover:bg-[#e6e6e6] active:bg-[#f2f2f2] cursor-pointer transition-all duration-100'
                >
                    <span className="text-sm text-[#292929] font-bold leading-tight">Go back</span>
                </button>
                <button 
                    type="button"
                    onClick={() => {
                        handleProceedToNextStep()
                    }}
                    disabled={isPending || isDisabled}
                    className={`flex justify-center gap-[0.5rem] p-[0.75rem] min-w-[100px] bg-[#ff6b00] rounded-[10px] ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#cc4c02] active:bg-[#ff6b00] cursor-pointer'} transition-all duration-100`}
                >
                    <span className='text-sm text-[#fafafa] font-bold leading-tight'>
                        {isPending
                            ? 'Creating service'
                            : 'Create Service'
                        }
                    </span>

                    {isPending && <LoadingSpinner size={15} color="#ffffff" />}
                </button>
            </div>
        </div>
    )
}

export default ThumbnailComp;