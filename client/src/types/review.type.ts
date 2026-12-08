
export type ReviewRequirement = {
    service_name: string,
    user_id: string | null,
    message: string | null
    ,
    is_anonymous: boolean,
    rating: number
}