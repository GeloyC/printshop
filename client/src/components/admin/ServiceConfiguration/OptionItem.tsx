
import type { ConfigurationOptions } from '../../../types/service/service.type';
import currencyFormat from '../../../utils/currencyFormat';

// icon
import Delete from '/src/assets/icon/delete_v2.svg?react'
import Edit from '/src/assets/icon/edit.svg?react'

type OptionItemProp = {
    option: ConfigurationOptions,
    handleEditOption: (id: string) => void,
    handleDeleteOption: (id: string) => void,
}

function OptionItem ({
    option,
    handleEditOption,
    handleDeleteOption
}: OptionItemProp) {

    return (
        <div key={option.id} className="flex items-center w-full bg-[#e6e6e6]/75 p-[0.75rem] rounded-[10px]">
            <div className="flex items-center gap-[0.5rem] w-full">
                <span className="text-sm font-bold">{option.option}</span>
                <span className="text-sm ">{currencyFormat(Number(option.price))}</span>
            </div>

            <div className="flex items-center gap-[0.5rem]">
                <button 
                    type="button" 
                    onClick={()=>handleEditOption(option.id)} 
                    className="cursor-pointer text-nowrap opacity-50 hover:opacity-100 active:opacity-50"
                >
                    <Edit className="size-4"/>
                </button>

                <button 
                    type="button" 
                    onClick={()=>handleDeleteOption(option.id)} 
                    className="cursor-pointer text-nowrap opacity-50 hover:opacity-100 active:opacity-50"
                >
                    <Delete className="size-4"/>
                </button>
            </div>
        </div>
    )
}

export default OptionItem;