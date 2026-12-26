import { useSearchParams } from "react-router-dom";

import { useGetOrdersAdmin } from "../../../hooks/order.hook";
import OrdersAdminForm from "./OrdersAdminForm";


function OrdersAdmin () {

    const [ searchParams, setSearchParams ] = useSearchParams();
    const referenceNumber = searchParams.get('reference_number') ?? '';
    const page = searchParams.get('page');

    const { data: orders=[] } = useGetOrdersAdmin(referenceNumber, Number(page));


    return <OrdersAdminForm 
        orders={orders}
        setSearchParams={setSearchParams}
        referenceNumber={referenceNumber}
    />
}


export default OrdersAdmin;