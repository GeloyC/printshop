import ServiceItem from "../../../components/client/services/ServiceItem"
import type { ServiceItemType } from "../../../types/service/service.type"




type ServiceListProp = {
    services: ServiceItemType[]
}

function ServiceList ({ services }: ServiceListProp) {

    console.log('serviceList: ', services);

    return (
        <div className="flex flex-col w-full gap-[1rem]">

            <span className="text-xl text-[#292929] font-bold">Our Services</span>

            <div className="grid grid-cols-4 w-full h-fit gap-[1rem]">
                {services?.map(service => (
                    <ServiceItem key={service.id}
                        service={service}
                    />
                ))}
            </div>
        </div>

    )
}


export default ServiceList