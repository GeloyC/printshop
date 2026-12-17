import type { SetStateAction } from "react";
import type { BasicInformationType } from "../../../types/service/service.type";
import currencyFormat from "../../../utils/currencyFormat";

interface SSBasicInformationProp {
    basicInformation: BasicInformationType;
    basePrice: number,
    setBasicInformation: React.Dispatch<SetStateAction<BasicInformationType>>
    isEditing: boolean
}

function SSBasicInformation ({
    basicInformation,
    basePrice,
    setBasicInformation,
    isEditing
}: SSBasicInformationProp) {


    return (
        <div className="flex flex-col gap-[1rem]">  
            <div className="flex items-center gap-[0.5rem]">
                <div className="flex items-center justify-center size-5 rounded-full bg-[#404040]">
                    <span className="text-xs font-bold text-[#fafafa]">1</span>
                </div>
                <span className="text-md font-bold text-[#292929]">Basic Information</span>
            </div>

            <div className="flex flex-col gap-[0.5rem] w-full">
                <span className="text-sm font-bold leading-none opacity-75">Name</span>

                <div className={`flex items-center justify-between w-full border-2 border-[#e6e6e6] ${isEditing && 'border-2 border-[#292929]/15 bg-[#fafafa]'} bg-[#e6e6e6] p-[0.75rem] rounded-[10px]`}>
                    <input type="text" name="service_name" id="service_name" 
                        value={basicInformation.name} onChange={(e)=>setBasicInformation(prev=>({
                            ...prev,
                            name: e.target.value
                        }))}
                        disabled={!isEditing}
                        className="w-full text-sm font-bold focus:outline-none"
                    />
                </div>
            </div>

            <div className="flex flex-col gap-[0.5rem] w-full">
                <span className="text-sm font-bold leading-none opacity-75">Description</span>

                <div className={`flex items-start justify-between w-full border-2 border-[#e6e6e6] ${isEditing && 'border-2 border-[#292929]/15 bg-[#fafafa]'} bg-[#e6e6e6] p-[0.75rem] rounded-[10px]`}>
                    <textarea name="" id="" rows={4} 
                    value={basicInformation.description} onChange={(e)=>setBasicInformation(prev=>({
                            ...prev,
                            description: e.target.value
                        }))}
                    disabled={!isEditing}
                    className="w-full text-sm focus:outline-none"></textarea>
                </div>
            </div>

            <div className="flex flex-col gap-[0.5rem] w-full">
                <span className="text-[14px] leading-none opacity-75"><strong>Base price</strong> (Automatically calculated from configuration price)</span>

                <div className={`flex items-center justify-between w-full border-2 border-[#e6e6e6] bg-[#e6e6e6] p-[0.75rem] rounded-[10px]`}>
                    <span className="text-sm leading-none font-bold text-[#292929]">{currencyFormat(basePrice)}</span>
                </div>
            </div>
        </div>
    )
}

export default SSBasicInformation;