import axios from 'axios';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getOrdersByStatus, getOrderPlacedCount, getOrdersAdmin, getOrderDetail, updateOrderStatus, downloadOrderItemFile, uploadReadyForPickUpImageProof, cancelOrder, getOrderCounts } from '../api/order.api';
import { useGetUser } from './user.hooks';


export function useGetOrdersByStatus (status: string) {

    return useQuery({
        queryKey: ['orders', status],
        queryFn: () => getOrdersByStatus(status)
    });
}


export function useGetOrderPlacedCount () {
    const { data: user } = useGetUser();

    return useQuery({
        queryKey: ['order-placed-count'],
        queryFn: () => getOrderPlacedCount(),
        enabled: !!user
    });
}

export function useGetOrderCount (status?: string) {
    return useQuery({
        queryKey: ['order-count', status],
        queryFn: () => getOrderCounts(status)
    });
}


export function useCancelOrder (reference_number: string|undefined, user_id: string) {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async () => {
            if (!reference_number) {
                throw new Error('Missing reference number');
            }

            return await cancelOrder(reference_number);
        }, onSuccess: () => Promise.all([
            queryClient.invalidateQueries({ queryKey: ['order-placed-count'] }),
            queryClient.invalidateQueries({ queryKey: ['order-item', reference_number] }),
            queryClient.invalidateQueries({ queryKey: ['notifications', user_id] }),
        ])
    });

}


// ------------ ADMIN API CALLES ------------- //

export function useGetOrdersAdmin (referenceNumber: string, page: number) {

    return useQuery({
        queryKey: ['orders-admin', referenceNumber, page],
        queryFn: ()=>getOrdersAdmin(page, referenceNumber)
    });
}

export function useGetOrderDetail (reference_number: string) {

    return useQuery({
        queryKey: ['order-detail', reference_number],
        queryFn: () => getOrderDetail(reference_number)
    });
}


export function useUpdateOrderStatus (reference_number: string, status: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => {
            const params = {reference_number: reference_number, status: status};
            return updateOrderStatus(params);
        },
        onSuccess: () => Promise.all([
            queryClient.invalidateQueries({ queryKey: ['orders', status] }),
            queryClient.invalidateQueries({ queryKey: ['order-detail', reference_number] }),
            queryClient.invalidateQueries({ queryKey: ['orders-admin'] }),
        ]),
    });
}

export function useUploadReadyForPickUpImageProof (reference_number: string) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (formData: FormData) => {
            await uploadReadyForPickUpImageProof(reference_number, formData)
        },
        onSuccess: ()=> {
            queryClient.invalidateQueries({ queryKey: ['order-detail', reference_number] });
        }, onError: (err: unknown) => {
            if (axios.isAxiosError(err)) {
                console.error('Message:', err.message);
                console.error('Status:', err.response?.status);
                console.error('Response:', err.response?.data);
                console.error('Request:', err.request);
            } else {
                console.error(err);
            }
        }
    });
}


export function useDownloadOrderFileItem () {
    return useMutation({
        mutationFn: (id: string) => downloadOrderItemFile(id)
    })
}