import { Link } from 'react-router-dom';
import type { ServiceItemAdmin } from '../../../types/service/service.type';
import currencyFormat from '../../../utils/currencyFormat';

type ServiceItemProp = {
    service: ServiceItemAdmin
}

function ServiceItem ({
    service
}: ServiceItemProp) {

    return (
        <div  className='group grid grid-cols-4 place-items-center justify-items-start w-full h-[2rem] hover:bg-[#fff0d3] w-full border-b border-[#292929]/10 cursor-pointer transition-all duration-200'>
            <Link to={`/admin/service/${service.slug}`} className='group-hover:underline group-active:text-[#292929]/75 pl-[0.5rem] text-sm text-[#292929] font-bold'>{service?.name}</Link>
            <span className='text-sm text-[#292929]'>{currencyFormat(Number(service.base_price))}</span>
            <div className={`flex p-[0.3rem] px-[0.5rem] rounded-full ${service.is_active ? 'bg-[#498d49]/50' : 'bg-[#b90000]/25'}`}>
                <span className='text-xs text-[#292929] leading-none font-bold'>
                    {service.is_active
                        ? 'Active'
                        : 'Inactive'
                    }
                </span>
            </div>
            <span className='text-xs font-bold text-[#292929]'>{(service.created_at)}</span>
        </div>
    )
}

export default ServiceItem