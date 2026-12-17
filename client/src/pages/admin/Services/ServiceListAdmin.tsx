
// component
import ServiceItem from './ServiceItem';

// type
import type { ServiceItemAdmin, ServiceItemType } from '../../../types/service/service.type';

type ServiceListAdminProp = {
    services: ServiceItemAdmin[]
}

function ServiceListAdmin ({ services }: ServiceListAdminProp) {


    return (
        <div className='flex flex-col w-full'>
            <div className='grid grid-cols-4 w-full justify-items-start pb-[0.5rem] opacity-75 border-b border-[#292929]/10'>
                <span className='pl-[0.5rem] text-xs font-bold text-[#404040] leading-none'>Service</span>
                <span className='text-xs font-bold text-[#404040] leading-none'>Base price</span>
                <span className='text-xs font-bold text-[#404040] leading-none'>Status</span>
                <span className='text-xs font-bold text-[#404040] leading-none'>Date created</span>
            </div>
            {services.map(service=>(
                <ServiceItem key={service?.id}
                    service={service}
                />
            ))}
        </div>
    )
}

export default ServiceListAdmin