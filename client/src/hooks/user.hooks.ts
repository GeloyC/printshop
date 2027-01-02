import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { changePassword, getUser, logout, updateProfile } from "../api/user.api";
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

export function useLogout () {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: logout,
        onSuccess: () => Promise.all([
            queryClient.invalidateQueries({ queryKey: ['user'] }),
            queryClient.invalidateQueries({ queryKey: ['order-placed-count'] }),
            window.location.href = "/"
        ])
    });
}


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


export const useChangePassword = () => {
    const queryClient = useQueryClient();
    
    return useMutation({
        mutationFn: async (payload: {
            current_password: string,
            new_password: string,
            new_password_confirmation: string
        }) => {
            return await changePassword(payload)
        },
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