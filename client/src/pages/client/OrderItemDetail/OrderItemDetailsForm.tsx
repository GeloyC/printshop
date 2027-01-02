import { useState, type SetStateAction } from 'react';


// icon
import type { OrderData, OrderItem } from '../../../types/order.type';
import { cloudflare_url } from '../../../utils/cloudflarePublicURL';
import { formatDate } from '../../../utils/formatDate';
import OrderItemStatus from './OrderItemStatus';
import HashTag from '/src/assets/icon/reference.svg?react'
import ModalWrapper from '../../../components/wrapper/ModalWrapper';
import ProofImage from '../../admin/Orders/ProofImage';
import FileItemModal from './FileItemModal';
import FileItemsTable from './FileItemsTable';
import CancelModalAlert from '../../../components/modal/client/CancelOrderAlert';
import { useCancelOrder } from '../../../hooks/order.hook';
import { useUserContext } from '../../../context/userContext';

type OrderItemDetailsFormProp = {
    referenceNumber?: string,
    IsOrderDataLoading: boolean,
    orderData?: OrderData,
    setIsReviewModalOpen: React.Dispatch<SetStateAction<boolean>>
}

function OrderItemDetailForm ({
    referenceNumber,
    IsOrderDataLoading,
    orderData,
    setIsReviewModalOpen
}: OrderItemDetailsFormProp) {

    const { user } = useUserContext();
    const orderStatusHistory = orderData?.order_status_histories
        ? JSON.parse(String(orderData.order_status_histories))
        : []

    const orderItems: OrderItem[] = orderData?.order_items
        ? JSON.parse(String(orderData?.order_items))
        : [];

        
    const [selectedItemId, setSelectedItemId] = useState<string|null>(null);
    const [isProofImageOpen, setIsProofImageOpen] = useState<boolean>(false);
    const [isFileItemModal, setIsFileItemModal] = useState<boolean>(false);
    const [isCancelModalOpen, setIsCancelModalOpen] = useState<boolean>(false);

    const handleSelectFileItem = (id: string) => {
        setSelectedItemId(id);
        setIsFileItemModal(true);
    }

    const selectedItemConfigurations: OrderItem|null = orderItems.find(item => item.id === selectedItemId) ?? null;
    const { 
        mutateAsync: cancelOrder, 
        isPending:cancelOrderPending 
    } = useCancelOrder(referenceNumber, user?.id);


    const canReview =
        orderData?.status === 'Completed' &&
        orderData?.is_rated === false;
    


    return (
        <div className="flex flex-col flex-1 items-start w-full p-[1rem] xl:p-[2rem] xl:px-[6rem] gap-[1.5rem]">
            <div className='flex flex-col xl:flex-row items-start justify-between w-full gap-[0.5rem] xl:gap-0'>
                <div className="flex flex-col items-start gap-[0.5rem]"> 
                    <div className="flex items-center gap-[1rem]">
                        <HashTag className="size-5 xl:size-8 opacity-50" color='#292929'/>
                        <span className="text-2xl xl:text-3xl text-[#ff6b00] font-bold leading-none">{referenceNumber}</span>
                    </div>

                    {orderData?.rfp_proof_image_url && (
                        <button
                            onClick={()=>setIsProofImageOpen(true)} 
                            className='cursor-pointer'
                        >
                            <span className='text-sm text-[#292929] font-bold hover:text-[#ff6b00] active:text-[#292929] text-nowrap leading-none underline'>View Ready-for-pickup image</span>
                        </button>
                    )}
                </div>

                
                <div className='flex justify-center items-start gap-[1rem]'>
                    <div className='flex items-center justify-end gap-[0.5rem] w-full'>
                        <button 
                            disabled={orderData?.status !== 'Order placed'}
                            onClick={()=>setIsCancelModalOpen(true)}
                            className={`flex p-[0.75rem] bg-[#e6e6e6] 
                                ${orderData?.status === 'Order placed' 
                                    ? 'hover:bg-[#B1B2B5]/50 active:bg-[#e6e6e6] cursor-pointer border border-[#292929]/50'
                                    : 'opacity-50 cursor-not-allowed border border-[#292929]/15'
                                } rounded-[10px] transition-all duration-200
                            `}
                        >
                            <span className='text-sm text-[#292929] text-nowrap leading-none'>Cancel order</span>
                        </button>
                        
                        <button 
                            disabled={!canReview}
                            onClick={()=>{
                                setIsReviewModalOpen(true);
                            }}
                            className={`flex p-[0.75rem] 
                                ${canReview
                                    ? 'bg-[#ff6b00] hover:bg-[#cc4c02] active:bg-[#ff6b00] cursor-pointer'
                                    : 'bg-[#292929]/50 opacity-50 cursor-not-allowed'
                                }  border border-[#292929]/25 rounded-[10px] transition-all duration-200
                            `}
                        >
                            <span className='text-sm text-[#fafafa] text-nowrap leading-none'>
                                {orderData?.is_rated === false
                                    ? 'Write a review'
                                    : 'Review sent'
                                }
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            <OrderItemStatus 
                status={orderData?.status}
                statusHistory={orderStatusHistory}
                lastUpdate={orderData?.updated_at}
                IsOrderDataLoading={IsOrderDataLoading}
            />
            
            <FileItemsTable
                orderItems={orderItems} 
                openFileDetail={(id: string)=>handleSelectFileItem(id)}
                orderTotal={Number(orderData?.order_total)}
            />


            {isProofImageOpen && (
                <ModalWrapper>
                    <ProofImage 
                        proof_image_url={String(orderData?.rfp_proof_image_url)}
                        close={()=>setIsProofImageOpen(false)}
                    />
                </ModalWrapper>
            )}

            {isFileItemModal && selectedItemId && (
                <ModalWrapper>
                    <FileItemModal 
                        close={()=>setIsFileItemModal(false)}
                        fileDetail={selectedItemConfigurations}
                    />
                </ModalWrapper>
            )}

            {isCancelModalOpen && (
                <ModalWrapper>
                    <CancelModalAlert 
                        cancelOrder={cancelOrder}
                        cancelOrderPending={cancelOrderPending}
                        cancel={()=>setIsCancelModalOpen(false)}
                    />
                </ModalWrapper>
            )}
        </div>
    )
}

export default OrderItemDetailForm;