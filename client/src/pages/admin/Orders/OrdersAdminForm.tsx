import Breadcrumb from "../../../components/Breadcrumb";
import type { OrderAdmin } from "../../../types/order.type";
import OrderItemAdmin from "./OrderItemAdmin";


type OrdersAdminFormProp = {
    orders: OrderAdmin[]
}

function OrdersAdminForm ({
    orders,
}: OrdersAdminFormProp) {



    return (
        <div className="relative flex flex-col w-full h-full bg-[#f2f2f2]">
            <div className="sticky top-0 flex items-center justify-between h-[3.5rem] p-[0.75rem] px-[1rem] bg-[#fafafa] border-b border-[#292929]/10">
                <span className="text-xl text-[#292929] font-bold">Orders</span>
            </div>


            <div className="flex flex-col w-full h-[calc(100dvh-3.5rem)] overflow-y-auto thin-scrollbar bg-[#f2f2f2] p-[1rem] gap-[1rem]">
                <Breadcrumb />

                <div className="flex flex-col w-full gap-[1rem] bg-[#fafafa] rounded-[10px] border border-[#292929]/15 py-[1rem]">
                    <div className="grid grid-cols-[4fr_4fr_4fr_4fr] place-items-start w-full">
                        {/* 
                            count
                            reference number
                            customer name
                            status
                            date
                        */}

                        <span className="text-sm text-[#292929] leading-none pl-[1rem]">Reference #</span>
                        <span className="text-sm text-[#292929] leading-none">Customer</span>
                        <span className="text-sm text-[#292929] leading-none">Status</span>
                        <span className="text-sm text-[#292929] leading-none">Date</span>
                    </div>
                    <div className="flex flex-col w-full">
                        {orders.map(order => (
                            <OrderItemAdmin key={order.id}
                                order={order}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OrdersAdminForm;