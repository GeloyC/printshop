import { Link } from "react-router-dom";
import type { ServiceItemType } from "../../../types/service/service.type";
import { cloudflare_url } from "../../../utils/cloudflarePublicURL";

// icon
import ArrowDiagonal from '/src/assets/icon/arrow-diagonal.svg?react'
import currencyFormat from "../../../utils/currencyFormat";


/*
* Service Item requirements
* 1. title
* 2. Thumbnail
* 3. service name slug ex. 'Document Print' turns to document_print 
*/

type ServiceItemProp = {
    service: ServiceItemType
}
function ServiceItem ({ service }: ServiceItemProp) {

    return (
        <Link 
            to={`/service/${service.slug}`} 
            className={`group relative flex xl:flex-col items-center xl:items-start gap-[0.5rem] min-w-0 w-full h-[100px] xl:h-[350px] transition-all duration-200`}
        >
            <div className='hidden xl:flex absolute top-4 right-4 z-10 rounded-full bg-[#ff6b00] opacity-0 group-hover:opacity-100 transition-all duration-200'>
                <ArrowDiagonal className={'size-7'} color="#FFF"/>
            </div>
            

            <div className="flex w-[75%] xl:w-full h-full xl:h-[70%] bg-[#fff] rounded-md group-hover:shadow-lg border border-[#292929]/15 overflow-hidden transition-all duration-200">
                <img src={`${cloudflare_url}${service?.thumbnail_url}`} alt="" className="object-cover w-full h-full transition-all duration-300"/>
            </div>

            <div className="flex flex-col justify-start w-full h-[30%] gap-[0.5rem] xl:py-[1rem] transition-all duration-100">
                <span className="text-md text-[#292929] text-wrap font-bold leading-none group-hover:underline transition-all duration-100">{service.name}</span>
                <span className="text-sm text-[#404040]/75 text-wrap leading-none">Price starts at <strong>{currencyFormat(Number(service.base_price))}</strong></span>
            </div>
        </Link>
    )
}


export default ServiceItem