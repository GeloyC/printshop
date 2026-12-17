import { useQuery } from "@tanstack/react-query";

import { 
    getAdminServiceBySlug, 
    getAllServiceAdmin 
} from "../../api/service";


export const useAdminSelectedService = (slug: string) => {
    return useQuery({
        queryKey: ['admin-selected-service', slug],
        queryFn: async () => {
            return await getAdminServiceBySlug(slug!);
        }, 
        enabled: !!slug,
        retry: false
    }); 
}

export const useGetAllServiceAdmin = () => {

    return useQuery({
        queryKey: ['services-admin'],
        queryFn: getAllServiceAdmin
    })
}