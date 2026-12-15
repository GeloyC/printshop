import { Link } from "react-router-dom";

import Arrow from '/src/assets/icon/arrow-with-tail.svg?react'


type ServiceNameType = {
    id: string,
    name: string,
    slug: string
}

type ServiceItemNavProp = {
    serviceName: ServiceNameType
    handleCloseDropdowns: () => void
}

function ServiceItemNav ({ serviceName, handleCloseDropdowns }: ServiceItemNavProp) {

    return (
        <Link to={`/service/${serviceName.slug}`} onClick={handleCloseDropdowns} className="flex items-center justify-start min-w-[300x] w-[300px] max-w-[400px] text-nowrap py-[0.75rem] gap-[0.2rem] hover:gap-[0.75rem] px-[0.5rem] hover:bg-[#cc4c02] active:bg-transparent rounded-[10px] transition-all duration-200">
            <Arrow className="size-5" color="#fff" />
            <span className="text-[14px] text-center text-[#fff] font-bold leading-none">{serviceName.name}</span>
        </Link>
    )
}

export default ServiceItemNav;