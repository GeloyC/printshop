
import { useSearchParams } from "react-router-dom"

// components
import OrdersForm from "./OrdersForm"

// hooks
import { useGetOrderCount, useGetOrdersByStatus } from "../../../hooks/orders/order.hook"


function Orders () {

    const [searchParams, setSearchParams] = useSearchParams();
    const status = searchParams.get('status') ?? '';

    const { data: orders = [], isLoading:isOrderLoading } = useGetOrdersByStatus(String(status));
    const { data: orderCountData  } = useGetOrderCount(status)
    const orderCounts = orderCountData?.counts ?? {};

    return <OrdersForm 
        setSearchParams={setSearchParams}
        status={status}
        orders={orders}
        isOrderLoading={isOrderLoading}
        orderCounts={orderCounts}
    />
}

export default Orders