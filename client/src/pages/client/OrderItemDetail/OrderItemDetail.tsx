import { useParams } from "react-router-dom";
import { useState } from "react";

// hooks
import { useGetOrderItemData } from "../../../hooks/cart/order_item.hook";

import OrderItemDetailForm from "./OrderItemDetailsForm";
import ReviewModal from "../../../components/modal/client/ReviewModal";
import ModalWrapper from "../../../components/wrapper/ModalWrapper";



function OrderItemDetail () {
    
    const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);

    const { reference_number } = useParams();
    const { data: orderData, isLoading:IsOrderDataLoading } = useGetOrderItemData(String(reference_number) ?? '', !!reference_number);

    console.log(orderData?.is_rated);

    return (
        <>
            <OrderItemDetailForm 
                referenceNumber={reference_number}
                IsOrderDataLoading={IsOrderDataLoading}
                orderData={orderData}
                setIsReviewModalOpen={setIsReviewModalOpen}
            />

            {isReviewModalOpen && (
                <ModalWrapper>
                    <ReviewModal 
                        close={()=>setIsReviewModalOpen(false)}
                        serviceName={orderData?.service_name ?? ""}
                        orderItemId={orderData?.id ?? ""}
                    />
                </ModalWrapper>
            )}
        </>
    )
}

export default OrderItemDetail;