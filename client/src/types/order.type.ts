import type { Metadata, SelectedOption } from "./file.type"

export type Order = {
    id: string,
    reference_number: string,
    status: string,
    updated_at: string,
    number_of_files: number,
    total_paid: number
}

export type OrderItem = {
    id: string,
    file_url: string, 
    metadata: Metadata,
    configuration: SelectedOption[],
    slug: string,
    additional_instruction?: string,
    quantity: number,
    unit_price: string,
    total_price: string
}


export type OrderCounts = {
    '': number;
    'Order placed': number;
    'Order confirmed': number;
    'Processing': number;
    'Ready-for-pickup': number;
    'Completed': number;
    'Cancelled': number;
};

export type OrderStatusHistoriesType = {
    id: string,
    status: string,
    updated_at: string
}


export type OrderData = {
    id: string,
    reference_number: string,
    customer_name?: string,
    user_id?: string,
    status: string,
    created_at: string,
    updated_at: string,
    order_total: number,
    order_status_histories: OrderStatusHistoriesType[],
    order_items: string
    rfp_proof_image_url?: string,
    service_name: string,
    is_rated: boolean
}

// admin order
export type OrderAdmin = {
    id: string,
    reference_number: string,
    customer_name: string,
    status: string,
    updated_at: string
}