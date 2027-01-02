
import type { OrderItem } from "../../../types/order.type";
import currencyFormat from "../../../utils/currencyFormat";


type FileItemsTable = {
    orderItems: OrderItem[],
    openFileDetail: (id: string) => void,
    orderTotal: number,
}

function FileItemsTable ({
    orderItems,
    openFileDetail,
    orderTotal,
}: FileItemsTable) {

    return (
        <div className="flex flex-col w-full h-full gap-[0.5rem]">
            <span className="text-sm text-[#292929] font-bold">File/s</span>
            
            <div className="flex flex-col w-full bg-[#fafafa] rounded-[10px] xl:rounded-[15px] border border-[#292929]/15 overflow-hidden">
                <div className="hidden xl:grid grid-cols-[5fr_1fr_1fr_1fr_1fr_1fr] w-full bg-[#292929] p-[1rem] border-b border-[#292929]/15">
                    <span className="text-sm text-[#fafafa] leading-none text-nowrap" >File</span>
                    <span className="text-sm text-[#fafafa] leading-none text-nowrap">Service</span>
                    <span className="text-sm text-[#fafafa] leading-none text-nowrap">Quantity</span>
                    <span className="text-sm text-[#fafafa] leading-none text-nowrap">Unit price</span>
                    <span className="text-sm text-[#fafafa] leading-none text-nowrap">Amount</span>
                    <span className="text-sm text-[#fafafa] leading-none text-nowrap">Size</ span>
                </div>

                <div className="flex xl:hidden w-full items-center justify-between bg-[#292929] p-[1rem]">
                    <span className="text-sm text-[#fafafa] leading-none text-nowrap">File</span>
                    <span className="text-sm text-[#fafafa] leading-none text-nowrap">Price</span>
                </div>

                {/* Item block */}
                {orderItems.map(item => (
                    <>
                        <div key={item.id} className="hidden xl:grid grid-cols-[5fr_1fr_1fr_1fr_1fr_1fr] w-full bg-[#fafafa] p-[1rem] border-b border-[#292929]/15">
                            <span onClick={()=>openFileDetail(item.id)} className="text-sm text-[#292929] text-nowrap underline opacity-50 hover:opacity-100 active:text-[#ff6b00] cursor-pointer leading-none transition-all duration-100">{item?.metadata.file_name}</span>
                            <span className="text-sm text-[#292929] text-nowrap font-bold leading-none">{item?.service_name}</span>
                            <span className="text-sm text-[#292929] text-nowrap leading-none">{item?.quantity}</span>
                            <span className="text-sm text-[#292929] text-nowrap leading-none">{currencyFormat(Number(item?.unit_price))}</span>
                            <span className="text-sm text-[#292929] text-nowrap leading-none">{currencyFormat(Number(item?.total_price))}</span>
                            {Number((Number(item?.metadata.file_size) / 1024).toFixed(2)) > 1024 
                                ? <span className='text-sm text-[#292929] leading-none text-nowrap'>{(Number(item?.metadata.file_size) / 1024 / 1024).toFixed(2)} mb</span>
                                : <span className='text-sm text-[#292929] leading-none text-nowrap'>{(Number(item?.metadata.file_size) / 1024).toFixed(2)} kB</span>
                            }
                        </div>

                        <div className="flex xl:hidden w-full items-center justify-between bg-[#fafafa] p-[1rem] border-b border-[#292929]/15">
                            <span onClick={()=>openFileDetail(item.id)} className="text-sm underline text-[#292929] active:text-[#ff6b00] leading-none text-nowrap w-[250px] truncate">{item?.metadata.file_name}</span>
                            <span className="text-sm text-[#292929] leading-none text-nowrap">{currencyFormat(Number(item?.total_price))}</span>
                        </div>
                    </>
                ))}
                

                <div className="hidden xl:grid grid-cols-[5fr_1fr_1fr_1fr_1fr_1fr] p-[1rem] w-full items-center">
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