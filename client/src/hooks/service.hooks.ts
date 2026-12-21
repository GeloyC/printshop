import { useQuery } from "@tanstack/react-query";

import { 
    getAdminServiceBySlug, 
    getAllService, 
    getAllServiceAdmin, 
    getClientServiceBySlug,
    getServiceConfiguration,
    getServiceConfigurations,
    getServiceNames
} from "../api/service";

export const useGetAllServiceAdmin = () => {

    return useQuery({
        queryKey: ['services-admin'],
        queryFn: getAllServiceAdmin
    })
}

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

export const useClientSelectedService = (slug: string) => {

    return useQuery({
        queryKey: ['client-selected-service', slug],
        queryFn: () => getClientServiceBySlug(slug!),
        enabled: !!slug,
        retry: false
    });
}

export const useServices = () => {
    return useQuery({
        queryKey: ['services'],
        queryFn: getAllService
    });
}

export const useServiceNames = () => {
    return useQuery({
        queryKey: ['service-names'],
        queryFn: getServiceNames
    });
}

export const useServiceConfiguration = (slug: string) => {
    return useQuery({
        queryKey: ['service-config', slug],
        queryFn: ()=>getServiceConfiguration(slug)
    })
}

export const useServiceConfigurations = () => {
    return useQuery({
        queryKey: ['service-configs'],
        queryFn: getServiceConfigurations
    });
}

