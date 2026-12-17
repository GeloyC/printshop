import { useQuery } from "@tanstack/react-query";
import { 
    getClientServiceBySlug, 
} from "../../api/service";


export const useClientSelectedService = (slug: string) => {
    
    return useQuery({
        queryKey: ['client-selected-service', slug],
        queryFn: async () => {
            return await getClientServiceBySlug(slug!);
        },
        enabled: !!slug,
        retry: false
    });
}


