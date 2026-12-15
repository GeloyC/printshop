import type { SetStateAction } from "react"
import type { Configuration } from "../../../types/service/service.type"

import ConfigurationItem from "../../../components/admin/ServiceConfiguration/ConfigurationItem"

interface ConfigurationProp {
    setIsConfigFieldOpen: React.Dispatch<SetStateAction<boolean>>
    isConfigFieldOpen: boolean
    configs: Configuration[]
    setConfigs: React.Dispatch<SetStateAction<Configuration[]>>
    setSelectedConfigEdit: React.Dispatch<SetStateAction<Configuration>>
    openEditModal: ()=>void;
    isEditing?: boolean,
    goBack: () => void,
    setIsThumbnailUploaded: React.Dispatch<SetStateAction<boolean>>
    setIsConfigurationFinished: React.Dispatch<SetStateAction<boolean>>
}

function CSConfiguration ({
    setIsConfigFieldOpen,
    isConfigFieldOpen,
    configs,
    setConfigs,
    setSelectedConfigEdit,
    openEditModal,
    isEditing,
    goBack,
    setIsThumbnailUploaded,
    setIsConfigurationFinished
}: ConfigurationProp) {


    const handleDeleteConfig = (id: string) => {
        setConfigs(config => config.filter(item => item.id !== id));
    }

    const selectConfigToEdit = (id: string) => {
        const selected = configs.find(item => item.id === id);

        if (!selected) return;

        setSelectedConfigEdit(selected);
        openEditModal();
    }

    const isDisabled = configs.length === 0;

    const handleProceedToNextStep = () => {
        if (!isDisabled) {
            setIsConfigurationFinished(true);
            setIsThumbnailUploaded(false);
        }
    }
    
    return (
        <div className="flex flex-col gap-[1.5rem] w-[500px]">
            <div className="flex flex-col w-full gap-[1rem]">
                <span className="text-lg text-[#292929] font-bold leading-tight">Configuration</span>
                <p className="text-sm opacity-75">Add a short description or instruction here about the configuration</p>
            </div>


            {configs?.length > 0 && (
                <div className="flex flex-col w-full gap-[0.5rem]">
                    {configs.map(config=>(
                        <ConfigurationItem key={config.id}
                            config={config}
                            onDelete={handleDeleteConfig}
                            selectConfigToEdit={()=>selectConfigToEdit(config.id)}
                            isEditing={isEditing}
                        />
                    ))}
                </div>
            )}

            <button 
                onClick={()=>setIsConfigFieldOpen(true)} 
                className={`bg-[#292929] hover:bg-[#404040] active:bg-[#292929] rounded-[10px] p-[0.75rem] ${isConfigFieldOpen ? 'opacity-50' : 'cursor-pointer'}`}
            >
                <span className="text-[#fff] text-sm font-bold">+ Add configuration</span>
            </button>


            <div className="flex items-center justify-end w-full gap-[0.5rem] mt-[1rem]">
                <button 
                    type="button"
                    onClick={goBack}
                    className='flex justify-center p-[0.75rem] rounded-[10px] bg-[#f2f2f2] hover:bg-[#e6e6e6] active:bg-[#f2f2f2] cursor-pointer transition-all duration-100'
                >
                    <span className="text-sm text-[#292929] font-bold leading-tight">Go back</span>
                </button>
                <button 
                    type="button"
                    onClick={handleProceedToNextStep}
                    className={`flex justify-center p-[0.75rem] min-w-[100px] bg-[#ff6b00] rounded-[10px] ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#cc4c02] active:bg-[#ff6b00] cursor-pointer'} transition-all duration-100`}
                >
                    <span className='text-sm text-[#fafafa] font-bold leading-tight'>Proceed</span>
                </button>
            </div>
        </div>
    )
}

export default CSConfiguration