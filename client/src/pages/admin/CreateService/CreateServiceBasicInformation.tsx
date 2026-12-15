import type { SetStateAction } from "react";
// import type { BasicInformationType } from "./CreateService"
import type { BasicInformationType } from "../../../types/service/service.type";

interface BasicInformationProp {
    basicInfo: BasicInformationType;
    setBasicInfo: React.Dispatch<SetStateAction<BasicInformationType>>
    setIsBasicInfoFinished: React.Dispatch<SetStateAction<boolean>>
}


function CreateServiceBasicInformation ({
    basicInfo,
    setBasicInfo,
    setIsBasicInfoFinished
}:BasicInformationProp) {


    const handleProceedToNextStep = () => {
        if (basicInfo.name && basicInfo.description) {
            console.log('now you can bruh');
            setIsBasicInfoFinished(true);
        }
    }

    const isDisabled = !basicInfo.name || !basicInfo.description;


    return (
        <div className="flex flex-col w-[500px] gap-[1.5rem]">
            <span className="text-lg text-[#292929] font-bold leading-tight">Basic Information</span>

            <div className="flex flex-col gap-[1rem] w-full">
                <div className="flex flex-col items-start w-full gap-[0.5rem]">
                    <span className="text-[14px] text-[#292929] font-bold">Service name</span>
                    <input type="text" name="service_name" id="service_name" required
                    value={basicInfo.name} onChange={(e) => setBasicInfo(prev => ({
                        ...prev,
                        name: e.target.value
                    }))}
                    className="w-full p-[0.75rem] font-bold text-sm bg-[#fafafa] border-2 border-[#292929]/15 rounded-[10px] focus:outline-[#ff6b00]" />
                </div>

                <div className="flex flex-col items-start w-full gap-[0.5rem]">
                    <span className="text-sm text-[#292929] font-bold">Description</span>
                    <textarea name="service_description" id="service_description" rows={4} required
                    value={basicInfo.description} onChange={(e) => setBasicInfo(prev => ({
                        ...prev,
                        description: e.target.value
                    }))} 
                    placeholder="Tell us about the service and provide instruction for the user..."
                    className="w-full p-[0.75rem] text-sm font-bold bg-[#fafafa] border-2 border-[#292929]/15 rounded-[10px] focus:outline-[#ff6b00]" />
                </div>

                {/* <div className="flex flex-col items-start w-full">
                    <span className="text-[14px] text-[#292929]/75 font-bold">Base Price (Php)</span>
                    <input type="text" name="service_base_price" id="service_base_price" 
                    value={basicInfo.base_price} 
                    onChange={(e) => {
                        const value = e.target.value;
                        const checkValue = /^\d*\.?\d*$/;

                        if (checkValue.test(value)) {
                            setBasicInfo(prev => ({
                                ...prev,
                                base_price: value
                            })
                        )}}
                    }
                    className="w-full p-[0.75rem] text-[14px] font-bold border border-[#292929]/25 bg-[#fafafa] rounded-[5px] focus:outline-[#ff6b00]" />
                </div> */}
            </div>

            <div className="flex items-center justify-end w-full gap-[0.5rem]">
                <button className="flex justify-center p-[0.75rem] rounded-[10px] bg-[#f2f2f2] hover:bg-[#e6e6e6] active:bg-[#f2f2f2] cursor-pointer transition-all duration-100">
                    <span className="text-sm text-[#292929] font-bold leading-tight">Cancel</span>
                </button>
                <button
                    onClick={handleProceedToNextStep} 
                    disabled={isDisabled}
                    className={`flex justify-center p-[0.75rem] rounded-[10px] bg-[#ff6b00] ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#cc4c02] active:bg-[#ff6b00] cursor-pointer'} transition-all duration-100`}
                >
                    <span className="text-sm text-[#fafafa] font-bold leading-tight">Proceed</span>
                </button>
            </div>
        </div>
    )

}

export default CreateServiceBasicInformation