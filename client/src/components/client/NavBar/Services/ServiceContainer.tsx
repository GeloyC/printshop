import ServiceItemNav from "./ServiceItemNav";

import Close from '/src/assets/icon/add.svg?react';

type ServiceNamesType = {
    id: string,
    name: string,
    slug: string
}

type ServiceContainerProp = {
    handleCloseDropdowns: () => void;
    serviceNames: ServiceNamesType[]
}

function ServiceContainer ({
    handleCloseDropdowns,
    serviceNames
}: ServiceContainerProp) {

    return (
        <div className="fade-up absolute top-0 xl:top-3 left-1/2 -translate-x-1/2 p-[0.5rem] flex flex-col w-full h-[100dvh] xl:h-fit xl:w-[400px] bg-[#ff6b00] rounded-[5px] xl:rounded-[15px] gap-[0.5rem] z-10">
            <div className="flex items-center justify-between w-full p-[0.5rem] border-b border-[#fff]/50">
                <span className="text-[14px] text-[#fff] font-bold leading-none">PICK A SERVICE</span>

                <button onClick={handleCloseDropdowns} className="flex items-center gap-[0.2rem] p-[0.2rem] px-[0.5rem] rounded-full hover:bg-[#ffc36d] active:bg-transparent cursor-pointer">
                    <span className="text-[14px] font-bold leading-none">close</span>
                    <Close className="size-5 rotate-45" />
                </button>
            </div>

            <div className="flex flex-col w-full h-[100%] xl:h-[400px] overflow-y-auto thin-scrollbar">
                {serviceNames.map(serviceName => (
                    <ServiceItemNav key={serviceName.id}
                        serviceName={serviceName}
                        handleCloseDropdowns={handleCloseDropdowns}
                    />
                ))}
            </div>
        </div>
    )
}

export default ServiceContainer;