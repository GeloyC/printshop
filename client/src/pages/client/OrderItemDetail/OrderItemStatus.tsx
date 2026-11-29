
// icons
import PendingIcon from '/src/assets/icon/pending.svg?react';
import Passed from '/src/assets/icon/check.svg?react';
import type { OrderStatusHistoriesType } from '../../../types/order.type';
import { formatDate } from '../../../utils/formatDate';
import LoadingSpinner from '../../../components/ui/LoadingSpinner/LoadingSpinner';

type OrderItemStatusProp = {
    status?: string,
    statusHistory: OrderStatusHistoriesType[]
}

function OrderItemStatus ({
    status,
    statusHistory
}: OrderItemStatusProp) {

    const statuses = [
        { name: 'Order placed', icon: PendingIcon },
        { name: 'Order confirmed', icon: PendingIcon },
        { name: 'Processing', icon: PendingIcon },
        { name: 'Ready-for-pickup', icon: PendingIcon },
        { name: 'Completed', icon: PendingIcon }
    ];

    const currentStatusIndex = statuses.findIndex(
        item => item.name === status
    );


    return (
        <div className="flex items-center justify-center w-full">
            {statuses.map((item, index) => {

                const Icon = item.icon;
                const current = index === currentStatusIndex;
                const passed = index < currentStatusIndex;


                const history = statusHistory?.find(
                    history => history.status === item.name
                );

                const updatedAt = history
                    ? formatDate(String(history.updated_at))
                    : '...';
                
                return (
                    <div 
                        className={`
                            flex w-full gap-[0.5rem] items-start p-[0.75rem] 
                            ${passed
                                ? 'bg-[#ffc16b] border-r border-dashed border-[#ff6b00]' 
                                : current
                                    ? 'bg-[#ff6b00] border-r border-dashed border-[#ff6b00]' 
                                    :'bg-[#B1B2B5]/80 border-dashed opacity-50'
                            }
                        `}
                    >
                        <div className={`flex items-center justify-center rounded-full
                            ${current 
                                ? 'bg-[#fafafa]'
                                : passed 
                                    ? 'bg-[#fafafa]'
                                    : 'bg-[#fafafa]'
                            }`}>
                            {passed 
                                ? <Passed className="size-5" color="#ffc16b" />
                                    : current   
                                        ? <Passed className="size-5" color="#ff6b00" />
                                        : <Icon className="size-5" color="#404040" />
                            }
                        </div>
                        
                        <div className="flex flex-col w-full items-start">
                            <span 
                                className={`
                                    text-md leading-none
                                    ${passed || current
                                        ? 'text-[#fafafa] font-bold' 
                                        : 'text-[#404040] font-bold group-hover:text-[#292929] transition-all duration-200' // next
                                    }
                                `}
                            >{item.name}</span>
                            <span 
                                className={`
                                    text-sm 
                                    ${passed || current
                                        ? 'text-[#fafafa]' 
                                        : 'text-[#404040]' // next
                                    }
                                `}
                            >{updatedAt}</span>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default OrderItemStatus;