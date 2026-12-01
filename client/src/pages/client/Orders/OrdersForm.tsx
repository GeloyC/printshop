

// components
import OrderItem from "./OrderItem"
import StatusTab from "./StatusTab"
import type { SetURLSearchParams } from "react-router-dom"
import type { Order, OrderCounts } from "../../../types/order.type"
// import { useGetOrderItemData } from "../../../hooks/cart/order_item.hook"

type OrdersFormProp = {
    setSearchParams: SetURLSearchParams
    status: string
    orders: Order[],
    isOrderLoading: boolean,
    orderCounts: Partial<OrderCounts>
}

function OrdersForm ({
    setSearchParams,
    status,
    orders,
    isOrderLoading,
    orderCounts
}: OrdersFormProp) {


    return (
        <>
            <div className="flex flex-1 flex-col w-full h-full py-[1rem] px-[6rem]">

                <div className="flex items-center justify-between w-full gap-[2rem]">
                    <span className="text-[24px] text-[#292929] font-bold leading-none">My Orders</span>
                    <StatusTab 
                        setSearchParams={setSearchParams}
                        status={status}
                        orders={orders}
                        orderCounts={orderCounts}
                    />
                </div>

                    {isOrderLoading   
                        ? (
                            <div className="flex flex-1 items-center justify-center w-full">
                            ... loading
                            </div>
                        ): orders.length == 0
                            ? (
                            <div className="flex flex-1 items-center justify-center w-full">
                                <span className="text-md text-[#292929] font-bold">
                                    {`0 results for ${status} items.`}
                                </span>
                            </div>
                            ):(
                                <div className="grid grid-cols-2 flex-col w-full gap-[0.75rem] py-[1rem]">
                                    {orders.map(order => (
                                        <OrderItem key={order.id}
                                            // viewOrder={()=>handleViewOrderData(order.id)}
                                            order={order}
                                            
                                        />
                                    )) }
                                </div>      
                            )
                    }
            </div>
        </>
    )
}


export default OrdersForm;