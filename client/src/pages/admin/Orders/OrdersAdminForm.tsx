import Breadcrumb from "../../../components/Breadcrumb";
import type { OrderAdmin } from "../../../types/order.type";
import type { SetURLSearchParams } from "react-router-dom"
import OrderItemAdmin from "./OrderItemAdmin";

// icons
import SearchIcon from '/src/assets/icon/search.svg?react'

type OrdersAdminFormProp = {
    orders: OrderAdmin[],
    setSearchParams: SetURLSearchParams,
    referenceNumber: string
}

function OrdersAdminForm ({
    orders,
    setSearchParams,
    referenceNumber
}: OrdersAdminFormProp) {


    return (
        <div className="relative flex flex-col w-full h-full bg-[#fafafa]">
            <div className="sticky top-0 flex items-center justify-between h-[3.5rem] p-[0.75rem] px-[1rem] bg-[#fafafa] border-b border-[#292929]/10">
                <span className="text-xl text-[#292929] font-bold">Orders</span>
                <div className="flex w-full p-[1rem] px-[2rem]">
                    <Breadcrumb />
                </div>
            </div>


            <div className="flex flex-col w-full h-[calc(100dvh-3.5rem)] overflow-y-auto thin-scrollbar p-[2rem]">

                <div className="flex items-center gap-[1rem] mb-[1rem] w-full">
                    <div className='flex items-center h-[2rem] px-[0.3rem] gap-[0.5rem] border border-[#292929]/25 rounded-[5px]'>
                        <SearchIcon className="size-6" />
                        <input 
                            type="search" 
                            name="order_search" 
                            id="order_search" 
                            value={referenceNumber}
                            onChange={(e)=>setSearchParams({ reference_number: e.target.value })}
                            placeholder='Search'
                            className='w-[300px] focus:outline-none text-sm text-[#292929] font-bold leading-none'
                        />
                    </div>
                </div>

                <div className="grid grid-cols-[2fr_4fr_3fr_4fr] place-items-start w-full pb-[0.5rem] border-b border-[#e6e6e6]/50">
                    {/* 
                        count
                        reference number
                        customer name
                        status
                        date
                    */}

                    <span className="text-xs font-bold text-[#292929] leading-none opacity-50 px-[0.75rem]">Reference #</span>
                    <span className="text-xs font-bold text-[#292929] leading-none opacity-50 px-[0.75rem]">Customer</span>
                    <span className="text-xs font-bold text-[#292929] leading-none opacity-50 px-[0.75rem]">Status</span>
                    <span className="text-xs font-bold text-[#292929] text-right leading-none opacity-50 w-full px-[0.75rem]">Date</span>
                </div>
                <ol className="flex flex-col w-full">
                    {orders.map(order => (
                        <OrderItemAdmin key={order.id}
                            order={order}
                        />
                    ))}
                </ol>
            </div>
        </div>
    )
}

export default OrdersAdminForm;