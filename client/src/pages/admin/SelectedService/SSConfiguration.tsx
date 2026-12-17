import ConfigurationItem from "../../../components/admin/ServiceConfiguration/ConfigurationItem";

// types
import type { Configuration } from "../../../types/service/service.type";
import type { SetStateAction } from "react";

interface SSConfigurationProp {
    configs: Configuration[]
    setConfigs: React.Dispatch<SetStateAction<Configuration[]>>
    setSelectedConfigEdit: React.Dispatch<SetStateAction<Configuration>>,
    openEditConfigModal: () => void;
    openAddConfigModal: () => void;
    isEditing: boolean
}

function SSConfiguration ({
    configs,
    setConfigs,
    setSelectedConfigEdit,
    openEditConfigModal,
    openAddConfigModal,
    isEditing
}: SSConfigurationProp) {

    const handleDeleteConfig = (id: string) => {
        setConfigs(config => config.filter(item => item.id !== id));
    }

    const selectConfigToEdit = (id: string) => {
        const selected = configs.find(item => item.id === id);

        if (!selected) return;

        setSelectedConfigEdit(selected);
        openEditConfigModal();
    }

    return (
        <div className="flex flex-col gap-[1rem]">
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-[0.5rem]">
                    <div className="flex items-center justify-center size-5 rounded-full bg-[#404040]">
                        <span className="text-xs font-bold text-[#fafafa]">3</span>
                    </div>
                    <span className="text-md font-bold text-[#292929]">Configuration</span>
                </div>

                {isEditing && (
                    <button onClick={openAddConfigModal} className={`flex bg-[#292929] hover:bg-[#404040] active:bg-[#292929] rounded-[10px] p-[0.75rem] cursor-pointer`}>
                        <span className="text-[#fff] text-sm leading-none">+ Add Configuration</span>
                    </button>
                )}
            </div>

            <p className="text-[14px] opacity-75">Add a short description or instruction here about the configuration</p>


            <div className="flex flex-col w-full gap-[0.5rem]">
                {configs.map(config => (
                    <ConfigurationItem key={config.id}
                        config={config}
                        onDelete={handleDeleteConfig}
                        selectConfigToEdit={()=>selectConfigToEdit(config.id)}
                        isEditing={isEditing}
                    />
                ))}
            </div>
        </div>
    )
}

export default SSConfiguration;