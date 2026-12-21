import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ReviewRequirement } from "../../types/review.type";
import { getReviews, sendReview } from "../../api/review.api";


export function useSendReview () {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: ReviewRequirement) => sendReview(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['reviews'] })
        }
    });
}


export function useGetReviews () {
    return useQuery({
        queryKey: ['reviews'],
        queryFn: getReviews
    });
}