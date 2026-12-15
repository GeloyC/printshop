// import type { 
//     Configuration, ConfigurationOptions, ConfigurationType } from "../../../pages/admin/CreateService/CreateService";

import type { 
    Configuration,
    ConfigurationOptions,
    ConfigurationType
} from "../../../types/service/service.type";

import { useState, type SetStateAction } from "react";

// icons
import Cancel from '/src/assets/icon/close.svg?react'
import Check from '/src/assets/icon/save-check.svg?react'
import Delete from '/src/assets/icon/delete_v2.svg?react'
import Edit from '/src/assets/icon/edit.svg?react'
import ArrowDown from '/src/assets/icon/arrow-no-tail.svg?react'
import OptionItem from "../../admin/ServiceConfiguration/OptionItem";

interface ModalProp {
    selectedConfig: Configuration
    close: () => void
    setSelectedConfigEdit: React.Dispatch<SetStateAction<Configuration>>
    setConfigs:React.Dispatch<SetStateAction<Configuration[]>>
}

function ConfigurationEditModal ({
    selectedConfig, 
    setSelectedConfigEdit,
    setConfigs,
    close
}: ModalProp) {

    const [isSelectionDropdownOpen, setIsSelectionDropdownOpen] = useState<boolean>(false);
    const selections = [
        { label: 'Select' },
        { label: 'Checkbox' },
        { label: 'Radio' }
    ];
    const [selectedType, setSelectedType] = useState<string>('Select a type');

    const handleSelectType = (type: string) => {
        setSelectedType(type);
        setSelectedConfigEdit(con => ({
            ...con,
            type: type.toLowerCase()
        }));
        setIsSelectionDropdownOpen(false);
    }  

    const [isOptionFieldOpen, setIsOptionFieldOpen] = useState<boolean>(false);
    const [newOption, setNewOption] = useState<ConfigurationOptions>({
        id: '',
        option: '',
        price: ''
    });

    const [optionToEdit, setOptionToEdit] = useState<ConfigurationOptions>({
        id: '',
        option: '',
        price: '' 
    });


    const handleSelectOption = (id: string) => {
        const selected = selectedConfig?.options.find(item => item.id === id);

        if (!selected) return;

        setOptionToEdit(selected)
    } 
    
    
    const handleAddOptions = ({id, option, price}: ConfigurationOptions) => {
        if (!option) {
            return console.log('Option name is empty!');
        }
        if (price === '') {
            return console.log('Price is not set properly!');
        }

        setSelectedConfigEdit((prev:Configuration) => ({
            ...prev,
            options: [
                ...prev.options,
                {id, option, price}
            ]
        }));

        setNewOption({
            id: '',
            option: '',
            price: ''
        });

        setIsOptionFieldOpen(false);
    }


    const handleDeleteOption = (option_name: string) => {
        setSelectedConfigEdit((prev) => ({
            ...prev,
            options: prev.options.filter(
                (opt) => opt.option !== option_name
            )
        }));
    };

    const closeOptionEditField = () => {
        setOptionToEdit({
            id: '',
            option: '',
            price: '' 
        })
    }

    const handleSaveOption = (editedOption: ConfigurationOptions) => {
        // save the edited option using this function
        setSelectedConfigEdit((prev:Configuration) => ({
            ...prev,
            options: prev.options.map((opt) =>
                opt.id === editedOption.id
                    ? editedOption
                    : opt
            )
        }));

        closeOptionEditField();
    }

    const handleSaveForm = (editedConfig: Configuration) => {
        console.log('Form Saved');
        console.log(selectedConfig);

        setConfigs(prev =>
            prev.map(config => 
                config.id === editedConfig.id
                    ? editedConfig
                    : config
            )
        )
        close();
    }

    const isDisabled = selectedConfig.options.length <= 0;

    return (
        <form onSubmit={() => handleSaveForm(selectedConfig)} className="fade-up flex flex-col w-[500px] bg-[#fff] rounded-[15px] gap-[1rem] p-[2rem] overflow-hidden">

            <span className="text-[24px] font-bold">Edit configuration</span>

            <div className="flex flex-col w-full gap-[0.5rem]">
                <div className="flex items-center w-full gap-[1rem]">

                    <div className="flex flex-col w-full gap-[0.2rem]">
                        <span className="text-[14px] font-bold">Label</span>
                        <input type="text" name="label" id="service_label" 
                        value={selectedConfig.label}
                        onChange={(e)=>setSelectedConfigEdit((prev) => ({
                            ...prev, 
                            label: e.target.value
                        }))}
                        className="min-w-0 w-full p-[0.5rem] text-[14px] text-[#292929] font-bold border-2 border-[#292929]/15 rounded-[10px]"/>
                    </div>
                </div>

                <div className="flex flex-col w-full gap-[0.5rem]">
                    <span className="text-sm text-[#292929] font-bold leading-tight">Type</span>
                    <div className="flex flex-col items-start w-full gap-[0.3rem]">
                        <button 
                            onClick={()=>setIsSelectionDropdownOpen(open => !open)}
                            type="button" 
                            className="flex items-center justify-between w-full p-[0.5rem] border-2 border-[#292929]/15 bg-[#f2f2f2] rounded-[10px] cursor-pointer"
                        >
                            <span className="text-sm text-[#292929] font-bold leading-tight">
                                {
                                    selectedConfig?.type === 'select'
                                        ? 'Dropdown'
                                        : selectedConfig.type.split('')[0].toUpperCase() + selectedConfig.type.split('').splice(1).join('')
                                }
                            </span>
                            <ArrowDown className="size-5 rotate-270" color="#292929"/>
                        </button>

                        {isSelectionDropdownOpen && (
                            <div className="flex flex-col items-start justify-between w-full p-[0.3rem] border-2 border-[#292929]/15 rounded-[10px] cursor-pointer">
                                {selections.map((selection, index) => (
                                    <button
                                        key={index}
                                        onClick={()=>handleSelectType(selection.label)}
                                        type="button"
                                        className="flex w-full p-[0.5rem] hover:bg-[#e6e6e6] rounded-[5px]"
                                    >
                                        <span className="text-sm text-[#292929] font-bold leading-tight">
                                            {selection.label === 'Select'
                                                ? 'Dropdown'
                                                : selection.label
                                            }
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-col w-full gap-[0.5rem] border-t border-dashed border-t-[#292929]/10 pt-[0.5rem]">
                    <div className="flex items-center justify-between gap-[0.3rem] w-full">
                        <span className="text-[14px] font-bold">Options</span>
                        
                    </div>

                    <div className="flex flex-col gap-[0.5rem] w-full break-all">
                        <div className="flex flex-col items-start w-full gap-[0.2rem]">
                            {selectedConfig.options.map((opt) => (
                                <>
                                    {optionToEdit.id === opt.id && (
                                        <>
                                            {optionToEdit && <div className="absolute inset-0 bg-[#292929]/75" />}
                                            <div 
                                                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full p-[0.5rem] z-10"
                                            >   
                                                <div className="flex flex-col items-start w-full p-[1rem] gap-[1rem] bg-[#fafafa] rounded-[15px]">
                                                    <span className="text-lg text-[#292929] font-bold leading-tight">Edit option</span>

                                                    <div className="flex flex-col items-center w-full gap-[1rem]">
                                                        <div className="flex flex-col items-start justify-between w-full">
                                                            <span className="text-[14px] font-bold text-nowrap">Name:</span>
                                                            <input 
                                                                type="text" 
                                                                name="option" 
                                                                id="option_new" 
                                                                value={optionToEdit.option} 
                                                                onChange={(e) => 
                                                                    setOptionToEdit(prev =>
                                                                        ({
                                                                            ...prev, 
                                                                            option:e.target.value
                                                                        })
                                                                    )
                                                                } 
                                                                required
                                                                className="w-full text-[14px] font-bold p-[0.5rem] rounded-[10px] border-2 border-[#292929]/15 focus:outline-none"
                                                            />
                                                        </div>

                                                        <div className="flex flex-col items-start justify-between w-full">
                                                            <span className="text-[14px] font-bold text-nowrap">Price:</span>

                                                            <input 
                                                                type="text" 
                                                                name="option" 
                                                                id="option_new" 
                                                                value={optionToEdit.price}
                                                                onChange={(e) =>{
                                                                    const value = e.target.value;
                                                                    const checkValue = /^\d*\.?\d*$/;

                                                                    if (checkValue.test(value)) {
                                                                        setOptionToEdit(prev =>
                                                                            ({
                                                                                ...prev, 
                                                                                price: value
                                                                            })
                                                                        )
                                                                    }
                                                                }} 
                                                                className="flex w-full text-[14px] font-bold p-[0.5rem] rounded-[10px] border-2 border-[#292929]/15 focus:outline-none"
                                                            />
                                                        </div>
                                                    </div>

                                                    <div className="flex items-center justify-end w-full gap-[0.3rem]">
                                                        <button 
                                                            type="button"
                                                            onClick={closeOptionEditField} 
                                                            className="flex items-center justify-center p-[0.75rem] min-w-[100px] cursor-pointer hover:bg-[#e6e6e6] active:bg-transparent rounded-[10px] transition-all duration-100"
                                                        >
                                                            <span className="text-sm text-[#292929] font-bold leading-tight">Cancel</span>
                                                        </button>

                                                        <button 
                                                            type="button"
                                                            onClick={()=>handleSaveOption(optionToEdit)}
                                                            className="flex items-center justify-center p-[0.75rem] min-w-[100px] cursor-pointer bg-[#292929] hover:bg-[#141414] active:bg-[#292929] rounded-[10px] transition-all duration-100">
                                                            <span className="text-sm text-[#fafafa] font-bold leading-tight">Save</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    )} 

                                    <OptionItem 
                                        option={opt}
                                        handleEditOption={()=>handleSelectOption(opt.id)}
                                        handleDeleteOption={()=>handleDeleteOption(opt.option)}
                                    />
                                    
                                    
                                </>
                            ))}

                        </div>

                        {selectedConfig.options.length <= 0 ? (
                            <div className="flex flex-col items-center justify-center w-full p-[1rem] gap-[0.5rem]">
                                <span className="text-[14px] font-bold opacity-50">Create a Radio item</span>
                                <button type="button" onClick={()=>setIsOptionFieldOpen(true)} 
                                disabled={isOptionFieldOpen}
                                className={`flex w-fit bg-[#272727] p-[0.5rem] transition-all duration-100 rounded-[10px] ${isOptionFieldOpen ? 'opacity-25 cursor-not-allowed' : 'active:bg-[#272727]/75 cursor-pointer'}`}>
                                    <span className="text-sm text-[#fff] px-[0.5rem] leading-tight">+ Create option</span>
                                </button>
                            </div>
                        ):(
                            <button type="button" 
                                onClick={()=>setIsOptionFieldOpen(true)}
                                disabled={isOptionFieldOpen}
                                className={`flex w-full justify-center bg-[#292929] hover:bg-[#141414]  py-[0.75rem] ${isOptionFieldOpen ? 'opacity-50 cursor-not-allowed' : 'active:bg-[#292929] cursor-pointer'} transition-all duration-100 rounded-[10px]`}
                            > 
                                <span className="text-[14px] text-[#fff] px-[0.5rem] leading-none">+ Add option</span>
                            </button>
                        )}
                        

                        {isOptionFieldOpen && <div className="absolute inset-0 bg-[#292929]/75"/>}
            {isOptionFieldOpen && (
                <div 
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full p-[0.5rem] z-10"
                >   
                    <div className="flex flex-col items-start w-full p-[1rem] gap-[1rem] bg-[#fafafa] rounded-[15px]">
                        <span className="text-lg text-[#292929] font-bold leading-tight">Create option</span>

                        <div className="flex flex-col items-center w-full gap-[1rem]">
                            <div className="flex flex-col items-start justify-between w-full">
                                <span className="text-[14px] font-bold text-nowrap">Name:</span>
                                <input 
                                    type="text" 
                                    name="option" 
                                    id="option_new" 
                                    value={newOption.option} 
                                    onChange={(e) => 
                                        setNewOption(prev =>
                                            ({
                                                ...prev, 
                                                option:e.target.value
                                            })
                                        )
                                    } 
                                    required
                                    className="w-full text-[14px] font-bold p-[0.5rem] rounded-[10px] border-2 border-[#292929]/15 focus:outline-none"
                                />
                            </div>

                            <div className="flex flex-col items-start justify-between w-full">
                                <span className="text-[14px] font-bold text-nowrap">Price:</span>

                                <input 
                                    type="text" 
                                    name="option" 
                                    id="option_new" 
                                    value={newOption.price}
                                    onChange={(e) =>{
                                        const value = e.target.value;
                                        const checkValue = /^\d*\.?\d*$/;

                                        if (checkValue.test(value)) {
                                            setNewOption(prev =>
                                                ({
                                                    ...prev, 
                                                    price: value
                                                })
                                            )
                                        }
                                    }} 
                                    className="flex w-full text-[14px] font-bold p-[0.5rem] rounded-[10px] border-2 border-[#292929]/15 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-end w-full gap-[0.3rem]">
                            <button 
                                type="button"
                                onClick={()=>setIsOptionFieldOpen(false)} 
                                className="flex items-center justify-center p-[0.75rem] min-w-[100px] cursor-pointer hover:bg-[#e6e6e6] active:bg-transparent rounded-[10px] transition-all duration-100"
                            >
                                <span className="text-sm text-[#292929] font-bold leading-tight">Cancel</span>
                            </button>

                            <button 
                                type="button"
                                onClick={
                                    ()=>handleAddOptions({ 
                                        id: crypto.randomUUID(),
                                        option: newOption.option, 
                                        price: newOption.price 
                                    })} 
                                className="flex items-center justify-center p-[0.75rem] min-w-[100px] cursor-pointer bg-[#292929] hover:bg-[#141414] active:bg-[#292929] rounded-[10px] transition-all duration-100">
                                <span className="text-sm text-[#fafafa] font-bold leading-tight">Save</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
                    </div>
                </div>
            </div>


            <div className="flex w-full items-center justify-end gap-[0.3rem] pt-[1rem]">
                <button type="button" onClick={close} className="w-[8rem] hover:bg-[#f2f2f2] bg-transparent rounded-[10px] py-[0.5rem] px-[1rem] text-[#292929] font-bold cursor-pointer transition-all duration-100">Cancel</button>

                <button 
                    disabled={isDisabled} 
                    className={`w-[8rem] bg-[#ff6b00] ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#cc4c02] active:bg-[#ff6b00] cursor-pointer'} rounded-[10px] py-[0.5rem] px-[1rem] text-[#fff] font-bold transition-all duration-100`}
                >
                    Save
                </button>
            </div>

        </form>
    )

} 

export default ConfigurationEditModal;