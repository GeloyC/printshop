
export type ReviewRequirement = {
    user_id: string | null,
    order_id: string,
    message: string | null,
    is_anonymous: boolean,
    rating: number
}

export type Review = {
    uuid: string,
    is_anonymous: boolean,
    message: string,
    rating: number,
    created_at: string,
    customer_name: string,
    reference_number: string,
} 