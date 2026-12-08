
import type { SetStateAction } from "react";
import type { OrderItem } from "../../../types/order.type";
import currencyFormat from "../../../utils/currencyFormat";


type FileItemsTable = {
    orderItems: OrderItem[],
    openFileDetail: (id: string) => void,
    serviceName?: string,
    orderTotal: number,
}

function FileItemsTable ({
    orderItems,
    openFileDetail,
    serviceName,
    orderTotal,
}: FileItemsTable) {

    return (
        <div className="flex flex-1 flex-col w-full h-full gap-[0.5rem]">
            <span className="text-sm text-[#292929] font-bold">File/s</span>
            
            <div className="flex flex-col w-full bg-[#fafafa] rounded-[15px] border border-[#292929]/15 overflow-hidden">
                <div className="grid grid-cols-[50%_10%_10%_10%_10%_10%] w-full bg-[#292929] p-[1rem] border-b border-[#292929]/15">
                    <span className="text-sm text-[#fafafa] leading-none">File</span>
                    <span className="text-sm text-[#fafafa] leading-none">Service</span>
                    <span className="text-sm text-[#fafafa] leading-none">Quantity</span>
                    <span className="text-sm text-[#fafafa] leading-none">Unit price</span>
                    <span className="text-sm text-[#fafafa] leading-none">Amount</span>
                    <span className="text-sm text-[#fafafa] leading-none">Size</ span>
                </div>

                {/* Item block */}
                {orderItems.map(item => (
                    <div key={item.id} className="grid grid-cols-[50%_10%_10%_10%_10%_10%] w-full bg-[#fafafa] p-[1rem] border-b border-[#292929]/15">
                        <span onClick={()=>openFileDetail(item.id)} className="text-sm text-[#292929] underline opacity-50 hover:opacity-100 active:text-[#ff6b00] cursor-pointer leading-none transition-all duration-100">{item?.metadata.file_name}</span>
                        <span className="text-sm text-[#292929] font-bold leading-none">{serviceName}</span>
                        <span className="text-sm text-[#292929] leading-none">{item?.quantity}</span>
                        <span className="text-sm text-[#292929] leading-none">{currencyFormat(Number(item?.unit_price))}</span>
                        <span className="text-sm text-[#292929] leading-none">{currencyFormat(Number(item?.total_price))}</span>
                        {Number((Number(item?.metadata.file_size) / 1024).toFixed(2)) > 1024 
                            ? <span className='text-sm text-[#292929] leading-none'>{(Number(item?.metadata.file_size) / 1024 / 1024).toFixed(2)} mb</span>
                            : <span className='text-sm text-[#292929] leading-none'>{(Number(item?.metadata.file_size) / 1024).toFixed(2)} kB</span>
                        }
                    </div>
                ))}

                <div className="grid grid-cols-[60%_10%_10%_10%_10%] p-[1rem] w-full items-center">
                    <span className="text-sm text-[#292929] leading-none"></span>
                    <span className="text-sm text-[#292929] leading-none"></span>
                    <span className="text-sm text-[#292929] leading-none"></span> 
                    <span className="text-sm text-[#ff6b00] font-bold leading-none">{currencyFormat(orderTotal)}</span>
                    <span className="text-sm text-[#292929] leading-none"></ span>
                </div>
            </div>
        </div>  
    )
}

export default FileItemsTable;