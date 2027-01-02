
import Close from '/src/assets/icon/close.svg?react'

import currencyFormat from "../../../utils/currencyFormat";
import type { SelectedOption } from '../../../types/file.type';
import type { OrderItem } from '../../../types/order.type';


type FileItemModalProp = {
    close: () => void,
    fileDetail: OrderItem | null
}

function FileItemModal ({
    close,
    fileDetail
}:FileItemModalProp) {

    console.log(fileDetail);

    const isDocument = 
        fileDetail?.metadata.file_type === 'application/pdf' ||
        fileDetail?.metadata.file_type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'

    return (
        <div className="fade-up fixed bottom-0 xl:static flex flex-col w-full xl:w-[500px] h-[80%] xl:h-fit overflow-y-auto thin-scrollbar bg-[#fafafa] rounded-t-[15px] xl:rounded-[15px] p-[1rem] pt-[2rem] xl:p-[2rem] gap-[1rem] mb-[4rem] xl:mb-0">
            <button onClick={close} className="absolute top-2 right-3 flex p-[0.5rem] rounded-full hover:bg-[#e6e6e6] active:bg-transparent cursor-pointer">
                <Close className="size-6" />
            </button>

            <span className="text-lg xl:text-2xl text-[#292929] font-bold leading-none">{fileDetail?.metadata.file_name}</span>


            <div className='flex flex-col w-full gap-[0.5rem]'>
                <span className='text-sm text-[#292929] font-bold leading-tight'>File details</span>

                <div className="flex flex-col w-full gap-[0.5rem] bg-[#e6e6e6]/50 rounded-[5px] py-[0.5rem]">
                    <div className='flex items-center justify-between w-full px-[0.5rem] py-[0.2rem] border-b border-dashed border-[#292929]/15'>
                        <span className='text-sm text-[#292929]/75 font-bold'>File size</span>
                        
                        {Number((Number(fileDetail?.metadata.file_size) / 1024).toFixed(2)) > 1024 
                            ? <span className='text-sm text-[#292929] font-bold'>{(Number(fileDetail?.metadata.file_size) / 1024 / 1024).toFixed(2)} mb</span>
                            : <span className='text-sm text-[#292929] font-bold'>{(Number(fileDetail?.metadata.file_size) / 1024).toFixed(2)} kB</span>
                        }
                    </div>

                    {isDocument && (
                        <div className='flex items-center justify-between w-full px-[0.5rem] py-[0.2rem] border-b border-dashed border-[#292929]/15'>
                            <span className='text-sm text-[#292929]/75 font-bold'>Pages</span>
                            <span className='text-sm text-[#292929] font-bold'>{fileDetail?.metadata.num_pages}</span>
                        </div>
                    )}

                    <div className='flex xl:hidden items-center justify-between w-full px-[0.5rem] py-[0.2rem] border-b border-dashed border-[#292929]/15'>
                        <span className='text-sm text-[#292929]/75 font-bold'>Service</span>
                        <span className='text-sm text-[#292929] font-bold'>{fileDetail?.service_name}</span>
                    </div>

                    <div className='flex xl:hidden items-center justify-between w-full px-[0.5rem] py-[0.2rem] border-b border-dashed border-[#292929]/15'>
                        <span className='text-sm text-[#292929]/75 font-bold'>Unit price (per page)</span>
                        <span className='text-sm text-[#292929] font-bold'>{currencyFormat(Number(fileDetail?.unit_price))}</span>
                    </div>
                </div>
            </div>

            <div className='flex flex-col gap-[0.5rem] w-full'>
                <span className='text-sm font-bold leading-tight opacity-75'>Specification</span>
                <div className="flex flex-col w-full gap-[0.5rem] bg-[#e6e6e6]/50 rounded-[5px] py-[0.5rem]">

                    {fileDetail?.configuration.map(config => (
                        <div className='flex w-full items-center justify-between px-[0.5rem] py-[0.2rem] border-b border-dashed border-[#292929]/15'>
                            <span className='text-sm text-[#292929]/75 font-bold'>{config.category}</span>
                            <span className='text-sm text-[#292929] font-bold'>{config.option} ({currencyFormat(Number(config.price))})</span>
                        </div>
                    ))}
                </div>
            </div>

            {fileDetail?.additional_instruction && (
                <div className='flex flex-col w-full gap-[0.5rem]'>
                    <span className='text-sm text-[#292929] font-bold leading-tight opacity-75'>Addition instruction</span>
                    <textarea 
                        name="file_" 
                        id="file_" 
                        defaultValue={fileDetail?.additional_instruction} 
                        disabled
                        className='text-md text-[#292929] font-bold bg-[#e6e6e6]/50 p-[0.5rem] rounded-[5px]'
                    ></textarea>
                </div>
            )}
        </div>
    )
}

export default FileItemModal;