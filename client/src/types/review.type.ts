
export type ReviewRequirement = {
    service_name: string,
    user_id: string | null,
    order_id: string,
    message: string | null,
    is_anonymous: boolean,
    rating: number
}