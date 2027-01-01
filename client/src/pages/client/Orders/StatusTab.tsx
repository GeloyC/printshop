import { type SetURLSearchParams } from "react-router-dom";
import type { Order, OrderCounts } from "../../../types/order.type";

type StatusTablProp = {
    setSearchParams: SetURLSearchParams
    status: string,
    orders: Order[],
    orderCounts: Partial<OrderCounts>
}

function StatusTab ({ setSearchParams, status,  orders, orderCounts }: StatusTablProp) {


    return (
        <div className="flex items-center w-full">

            <button onClick={() => setSearchParams({ status: '' })} 
                className={`relative group flex items-center justify-center  p-[0.5rem] px-[1rem] gap-[0.2rem] min-w-[100px] cursor-pointer rounded-[10px] ${status === '' ? 'bg-[#ffc16b] border-b-2 border-[#ff6b00]' : 'border-b-2 border-[#fff8ec]'} transition-all duration-100`}
            >
                <span className={`text-[16px] text-[#292929] font-bold transition-all duration-100`}>
                    All
                </span>
            </button>

            <button onClick={() => setSearchParams({ status: 'Order placed' })} 
                className={`
                relative group flex items-center justify-center bg-gradient-to-b rounded-[10px] p-[0.5rem] px-[1rem] gap-[0.2rem] min-w-[100px] cursor-pointer ${status === 'Order placed' ? 'bg-[#ffc16b] border-b-2 border-[#ff6b00]' : 'border-b-2 border-[#fff8ec]'} transition-all duration-100`}
            > 
                <span className={`text-[16px] text-[#292929] font-bold transition-all duration-100`}>
                    Order placed
                </span>
                {Number(orderCounts['Order placed']) > 0 && (
                    <div className="flex items-center justify-center size-5 rounded-full bg-[#404040]">
                        <span className="text-xs font-bold text-[#fafafa]">{orderCounts['Order placed'] ?? 0}</span>
                    </div>
                )}
            </button>

            <button onClick={() => setSearchParams({ status: 'Order confirmed' })} 
                className={`relative group flex items-center justify-center rounded-[10px] py-[0.5rem] px-[1rem] gap-[0.2rem] min-w-[100px]  cursor-pointer ${status === 'Order confirmed' ? 'bg-[#ffc16b] border-b-2 border-[#ff6b00]' : 'border-b-2 border-[#fff8ec]'} transition-all duration-100`}
            >
                <span className={`text-[16px] text-[#292929] font-bold transition-all duration-100`}>
                    Order confirmed
                </span>

                {Number(orderCounts['Order confirmed']) > 0 && (
                    <div className="flex items-center justify-center size-5 rounded-full bg-[#404040]">
                        <span className="text-xs font-bold text-[#fafafa]">{orderCounts['Order confirmed'] ?? 0}</span>
                    </div>
                )}
            </button>

            <button onClick={() => setSearchParams({ status: 'Processing' })} 
                className={`relative group flex items-center justify-center rounded-[10px] py-[0.5rem] px-[1rem] gap-[0.2rem] min-w-[100px] cursor-pointer ${status === 'Processing' ? 'bg-[#ffc16b] border-b-2 border-[#ff6b00]' : 'border-b-2 border-[#fff8ec]'} transition-all duration-100`}
            >
                <span className={`text-[16px] text-[#292929] font-bold transition-all duration-100`}>
                    Processing
                </span>

                {Number(orderCounts['Processing']) > 0 && (
                    <div className="flex items-center justify-center size-5 rounded-full bg-[#404040]">
                        <span className="text-xs font-bold text-[#fafafa]">{orderCounts['Processing'] ?? 0}</span>
                    </div>
                )}
            </button>

            <button onClick={() => setSearchParams({ status: 'Ready-for-pickup' })} 
                className={`relative group flex items-center justify-center rounded-[10px] py-[0.5rem] px-[1rem] gap-[0.2rem] min-w-[100px]  cursor-pointer ${status === 'Ready-for-pickup' ? 'bg-[#ffc16b] border-b-2 border-[#ff6b00]' : 'border-b-2 border-[#fff8ec]'} transition-all duration-100`}
            >
                <span className={`text-[16px] text-[#292929] font-bold transition-all duration-100`}>
                    Ready-for-pickup
                </span>

                {Number(orderCounts['Ready-for-pickup']) > 0 && (
                    <div className="flex items-center justify-center size-5 rounded-full bg-[#404040]">
                        <span className="text-xs font-bold text-[#fafafa]">{orderCounts['Ready-for-pickup'] ?? 0}</span>
                    </div>
                )}
            </button>

            <button onClick={() => setSearchParams({ status: 'Completed' })} 
                className={`relative group flex items-center justify-center min-w-[100px] rounded-[10px] py-[0.5rem] px-[1rem] gap-[0.2rem] cursor-pointer ${status === 'Completed' ? 'bg-[#ffc16b] border-b-2 border-[#ff6b00]' : 'border-b-2 border-[#fff8ec]'} transition-all duration-100`}
            >
                <span className={`text-[16px] text-[#292929] font-bold transition-all duration-100`}>
                    Completed
                </span>

                {Number(orderCounts['Completed']) > 0 && (
                    <div className="flex items-center justify-center size-5 rounded-full bg-[#404040]">
                        <span className="text-xs font-bold text-[#fafafa]">{orderCounts['Completed'] ?? 0}</span>
                    </div>
                )}
            </button>

            <button onClick={() => setSearchParams({ status: 'Cancelled' })} 
                className={`relative group flex items-center justify-center min-w-[100px] rounded-[10px] py-[0.5rem] px-[1rem] gap-[0.2rem] cursor-pointer ${status === 'Cancelled' ? 'bg-[#ffc16b] border-b-2 border-[#ff6b00]' : 'border-b-2 border-[#fff8ec]'} transition-all duration-100`}
            >
                <span className={`text-[16px] text-[#292929] font-bold transition-all duration-100`}>
                    Cancelled
                </span>

                {Number(orderCounts['Cancelled']) > 0 && (
                    <div className="flex items-center justify-center size-5 rounded-full bg-[#404040]">
                        <span className="text-xs font-bold text-[#fafafa]">{orderCounts['Cancelled'] ?? 0}</span>
                    </div>
                )}
            </button>
        </div>
    )
}

export default StatusTab;