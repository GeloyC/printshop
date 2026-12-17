import { Link } from "react-router-dom";

import type { OrderAdmin } from "../../../types/order.type";
import { formatDate } from "../../../utils/formatDate";

// icon
import ReferenceIcon from '/src/assets/icon/reference.svg?react';

type OrderItemAdminProp = {
    order: OrderAdmin
}

function OrderItemAdmin ({
    order,
}: OrderItemAdminProp) {

    

    return (
        <div 
            className="group grid grid-cols-[2fr_4fr_3fr_4fr] w-full bg-[#fafafa] hover:bg-[#f2f2f2] border-b border-[#e6e6e6]/50 transition-all duration-200 h-[2rem]"
        >
            <Link to={`/admin/orders/${order.reference_number}`} className="flex items-center justify-start w-full px-[0.75rem] gap-[0.5rem]">
                <ReferenceIcon className="size-0 opacity-0 group-hover:opacity-100 group-hover:size-4 transition-all duration-100" color="#ff6b00"/>
                <span className="text-sm text-[#292929] font-bold leading-none hover:underline cursor-pointer">{order.reference_number}</span>
            </Link>

            <div className="flex items-center justify-start w-full px-[0.5rem] gap-[0.5rem]">
                <div className="flex size-6 rounded-full bg-[#e6e6e6]">
                    {/* profile image of user */}
                </div>
                <span className="text-sm text-[#292929] font-bold leading-none">{order.customer_name}</span>
            </div>

            <div className="flex w-full justify-start p-[0.2rem] px-[0.5rem]">
                <div 
                    className={`flex items-center justify-start w-[50%] gap-[0.5rem] px-[0.5rem] rounded-full
                        ${order.status === 'Order placed' 
                                ? 'bg-[#ffc36d]/25'
                                : order.status === 'Order confirmed'
                                    ? 'bg-[#ff6b00]/25'
                                    : order.status === 'Processing'
                                        ? 'bg-[#B1B2B5]/25'
                                        : order.status === 'Ready-for-pickup'
                                            ? 'bg-[#292929]/15'
                                            :  order.status === 'Completed'
                                                ? 'bg-[#498d49]/25'
                                                : 'bg-[#b90000]/25'
                        }
                    `}
                >
                    <div 
                        className={`size-2 rounded-full
                            ${order.status === 'Order placed' 
                                ? 'bg-[#ffc36d]'
                                : order.status === 'Order confirmed'
                                    ? 'bg-[#ff6b00]'
                                    : order.status === 'Processing'
                                        ? 'bg-[#B1B2B5]'
                                        : order.status === 'Ready-for-pickup'
                                            ? 'bg-[#292929]'
                                            :  order.status === 'Completed'
                                                ? 'bg-[#498d49]'
                                                : 'bg-[#b90000]/75'
                            }
                        `} 
                    />
                    <span className={`text-xs text-[#292929] font-bold leading-none rounded-[5px]`}
                    >
                        {order.status}
                    </span>
                </div>
            </div>

            <div className="flex items-center justify-end w-full px-[0.75rem]">
                <span className="text-xs font-bold text-[#292929]/50 leading-none">{formatDate(String(order.updated_at))}</span>
            </div>
        </div>
    )
}


export default OrderItemAdmin;