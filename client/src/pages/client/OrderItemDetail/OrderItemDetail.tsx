import { useParams } from "react-router-dom";

// hooks
import { useGetOrderItemData } from "../../../hooks/cart/order_item.hook";

import OrderItemDetailForm from "./OrderItemDetailsForm";



function OrderItemDetail () {

    const { reference_number } = useParams();

    const { data: orderData, isLoading:IsOrderDataLoading } = useGetOrderItemData(String(reference_number) ?? '', !!reference_number);
    
    return <OrderItemDetailForm 
        referenceNumber={reference_number}
        IsOrderDataLoading={IsOrderDataLoading}
        orderData={orderData}
    />
}

export default OrderItemDetail;