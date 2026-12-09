import type { ReviewRequirement } from "../types/review.type";
import api from "./api";


export async function sendReview (payload: ReviewRequirement) {
    const response = await api.post('/api/review', payload);
    return response.data;
}

export async function getReviews () {
    const response = await api.get('/api/admin/reviews');
    return response.data;
}