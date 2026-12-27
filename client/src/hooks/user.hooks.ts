import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getUser, updateProfile } from "../api/user.api";
import axios from "axios";

export function useGetUser () {

    return useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try {
                return await getUser();
            } catch (err: any) {
                if (err.response?.status === 401) {
                    return null;
                }

                throw err;
            }
        },
        retry: false,
        refetchOnWindowFocus: true
    });
};

export function useUpdateProfile () {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: (formData: FormData) => updateProfile(formData),
        onSuccess: () => Promise.all([
            queryClient.invalidateQueries({ queryKey: ['user'] })
        ]),
        onError: (err: unknown) => {
            if (axios.isAxiosError(err)) {
                if (err.response?.status === 409) {
                    console.log('error message:', err.response.data.message);

                    return;
                }
            } else {
                console.log('Unexpected error:', err);
            }
            throw err;
        }
    });
}