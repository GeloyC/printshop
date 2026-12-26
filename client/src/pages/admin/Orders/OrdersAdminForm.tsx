import type { OrderAdmin } from "../../../types/order.type";
import { type SetURLSearchParams } from "react-router-dom"
import OrderItemAdmin from "./OrderItemAdmin";

// icons
import SearchIcon from '/src/assets/icon/search.svg?react'
import ArrowIcon from '/src/assets/icon/arrow-no-tail.svg?react'

type OrderPagination = {
    current_page: number,
    per_page: number,
    total_items: number,
    total_pages: number,
    offset: number,
    has_next_page: boolean,
    has_previous_page: boolean
}

type OrderT = {
    data: OrderAdmin[],
    pagination: OrderPagination
}

type OrdersAdminFormProp = {
    orders: OrderT,
    setSearchParams: SetURLSearchParams,
    referenceNumber: string
}

function OrdersAdminForm ({
    orders,
    setSearchParams,
    referenceNumber
}: OrdersAdminFormProp) {


    let totalPage = orders.pagination?.total_pages ?? 0;
    const pages = Array.from(
        { length: totalPage },
        (_,index) => index + 1 
    )

    const handlePageChange = (pageNumber: number) => {
        setSearchParams(prev => {
            prev.set('page', String(pageNumber));
            return prev;
        });
    }

    const currentPage = orders.pagination?.current_page;
    const previousPage = () => {
        setSearchParams(prev => {
            prev.set('page', String(Math.max(1, currentPage - 1)));
            return prev;
        });
    }
    const nextPage = () => {
        setSearchParams(prev => {
            prev.set('page', String(Math.max(1, currentPage + 1)));
            return prev;
        });
    }

    const hasNextPage = orders.pagination?.has_next_page;
    const hasPreviousPage = orders.pagination?.has_previous_page;
    
    return (
        <div className="relative flex flex-col w-full h-full bg-[#fafafa]">
            <div className="sticky top-0 flex items-center h-[3.5rem] p-[0.75rem] px-[1rem] gap-[2rem] bg-[#fafafa] border-b border-[#292929]/10">
                <span className="text-xl text-[#292929] font-bold">Orders</span>

                    <div className='flex items-center h-[2rem] px-[0.3rem] gap-[0.5rem] border border-[#292929]/25 rounded-[5px]'>
                        <SearchIcon className="size-6" />
                        <input 
                            type="search" 
                            name="order_search" 
                            id="order_search" 
                            value={referenceNumber}
                            onChange={(e)=>setSearchParams({ reference_number: e.target.value })}
                            placeholder='Search for Reference number'
                            className='w-[300px] focus:outline-none text-xs text-[#292929] font-bold leading-none'
                        />
                    </div>
            </div>


            <div className="relative flex flex-col w-full justify-between h-[calc(100dvh-3.5rem)] overflow-y-auto thin-scrollbar p-[2rem]">

                <div className="flex flex-col w-full">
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
                        {orders?.data?.map(order => (
                            <OrderItemAdmin key={order.id}
                                order={order}
                            />
                        ))}
                    </ol>
                </div>

                <div className="flex items-center justify-start w-full mt-[1rem] gap-[0.5rem]">
                    <button 
                        disabled={!hasPreviousPage} 
                        onClick={previousPage}
                        className={`flex items-center justify-center size-8 bg-[#e6e6e6]/50 hover:bg-[#e6e6e6] active:bg-[#e6e6e6]/50 border border-[#292929]/50 rounded-[10px] ${hasPreviousPage ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'}`}
                    >
                        <ArrowIcon className="size-5" color="#292929" />
                    </button> 

                    <div className="flex items-center gap-[0.3rem]">
                        {pages.map(page => (
                            <button 
                                key={page} 
                                onClick={()=>handlePageChange(page)}
                                className={`
                                    flex items-center justify-center size-8 
                                    border border-[#292929]/50 rounded-[10px] cursor-pointer
                                    ${page === currentPage
                                        ? 'bg-[#292929] text-[#fafafa]' 
                                        : 'bg-[#e6e6e6]/50 hover:bg-[#e6e6e6] active:bg-[#e6e6e6]/50 text-[#292929]'
                                    }
                                `}
                            >
                                <span className="text-xs font-bold leading-none">{page}</span>
                            </button>
                        ))}
                    </div>

                    <button 
                        disabled={!hasNextPage} 
                        onClick={nextPage}
                        className={`flex items-center justify-center size-8 bg-[#e6e6e6]/50 hover:bg-[#e6e6e6] active:bg-[#e6e6e6]/50 border border-[#292929]/50 rounded-[10px] ${hasNextPage ? 'cursor-pointer' : 'opacity-50 cursor-not-allowed'}`}
                    >
                        <ArrowIcon className="size-5 -rotate-180" color="#292929"/>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default OrdersAdminForm;