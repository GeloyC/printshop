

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

    const hasOrders = Array.isArray(orders) && orders.length > 0

    return (
        <div className="relative flex flex-col flex-1 w-full xl:py-[1rem] px-[1rem] xl:px-[6rem]">

            <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between w-full gap-[1rem] xl:gap-[2rem]">
                <span className="text-xl text-[#292929] font-bold leading-none">My Orders</span>

                {/* Make responsive for mobile */}
                <StatusTab 
                    setSearchParams={setSearchParams}
                    status={status}
                    orderCounts={orderCounts}
                /> 
            </div>

            {isOrderLoading ? (
                <div className="flex flex-1 items-center justify-center w-full">
                    ... loading
                </div>
            ) : !hasOrders ? (
                <div className="flex flex-1 items-center justify-center w-full">
                    <span className="text-md text-[#292929] font-bold">
                        {`0 results for ${status} items.`}
                    </span>
                </div>
            ) : (
                <div className="grid grid-cols-1 xl:grid-cols-2 w-full gap-[0.75rem] py-[1rem]">
                    {orders.map((order) => (
                        <OrderItem
                            key={order.id}
                            // viewOrder={() => handleViewOrderData(order.id)}
                            order={order}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}


export default OrdersForm;