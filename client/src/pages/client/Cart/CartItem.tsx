import { useState, type SetStateAction } from 'react'

// icons
import Delete from '/src/assets/icon/delete_v2.svg?react'
import Add from '/src/assets/icon/add.svg?react'
import Subtract from '/src/assets/icon/subtract.svg?react'
import PDFIcon from '/src/assets/icon/pdf-icon.svg?react'
import DOCXIcon from '/src/assets/icon/word-icon.svg?react'
import ImageIcon from '/src/assets/icon/image-icon.svg?react'
import ConfigIcon from '/src/assets/icon/configuration-item.svg?react'
import Service from '/src/assets/icon/service.svg?react'
import Arrow from '/src/assets/icon/arrow-no-tail.svg?react';
import UnitPrice from '/src/assets/icon/price-unit.svg?react';


import type { CartItemType } from '../../../types/file.type'
import currencyFormat from '../../../utils/currencyFormat'
import makeSlugCapital from '../../../utils/makeSlugCapital'
import { useAddCartItemQuantity, useDeleteCartItem, useSubtractCartItemQuantity } from '../../../hooks/order_item.hook'
import { useUserContext } from '../../../context/userContext'
import ModalWrapper from '../../../components/wrapper/ModalWrapper'
import DeleteItemFromCartAlert from '../../../components/modal/client/DeleteItemFromCartAlert'
import LoadingSpinner from '../../../components/ui/LoadingSpinner/LoadingSpinner'




type CartItemProp = {
    cartItem: CartItemType
    openConfiguration: () => void
    setSkipDeleteConfirmation: React.Dispatch<SetStateAction<boolean>>
    skipDeleteConfirmation: boolean
}

function CartItem ({
    cartItem,
    openConfiguration,
    setSkipDeleteConfirmation,
    skipDeleteConfirmation
}: CartItemProp) {
    
    const [deleteAlertOpen, setDeleteAlertOpen] = useState<boolean>(false);
    

    const { user } = useUserContext()

    const {mutate: addQuantity, isPending: isAddPending} = useAddCartItemQuantity(cartItem.id, user?.id);
    const {mutate: subtractQuantity, isPending: isSubtractPending} = useSubtractCartItemQuantity(cartItem.id, user?.id);
    const {mutate: deleteItem} = useDeleteCartItem(cartItem.id, user?.id);
    

    const handleOpenAlert = () => {
        if (skipDeleteConfirmation) {
            deleteItem();
            return;
        }
        setDeleteAlertOpen(true)
    }



    return (
        <>
            <div className={`flex flex-col w-full p-[1rem] gap-[0.3rem] bg-[#fff] border border-[#292929]/25 rounded-[5px]`}>
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-[0.5rem]">
                        {cartItem?.metadata?.file_type == 'application/pdf' 
                            ? <PDFIcon className='size-6' color="#F40F02" /> 
                            : cartItem?.metadata?.file_type == 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
                                ? <DOCXIcon className='size-6' color='#1B5EBE' />
                                : <ImageIcon className='size-6' color='#292929' />   
                        }

                        <span className="text-md text-[#292929] font-bold leading-none">{cartItem?.metadata?.file_name}</span>
                    </div>
                    <span className="text-md font-bold text-[#ff6b00] leading-none">{currencyFormat(Number(cartItem?.total_price))}</span>
                </div>

                <div className="flex flex-col xl:flex-row items-center justify-between">
                    <div className="flex flex-col xl:flex-row items-start xl:items-center w-full gap-x-[1rem] py-[0.5rem]">
                        <div className='flex items-center gap-[0.3rem] opacity-50'>
                            <Service className='size-4' />
                            <span className="text-sm">{makeSlugCapital(cartItem?.slug)}</span>
                        </div> 

                        <div className='flex items-center gap-[0.3rem] opacity-50'>
                            <UnitPrice className="size-4" />
                            <span className='text-sm'>{currencyFormat(Number(cartItem?.unit_price))}</span>
                        </div>

                        <button onClick={openConfiguration} className='group flex items-center gap-[0.3rem] hover:opacity-100 rounded-[10px] cursor-pointer'>
                            <ConfigIcon className='size-4' />
                            <span className="text-sm font-bold underline">Edit configuration</span>
                            <Arrow className="size-4 rotate-180 group-hover:translate-x-1 group-active:translate-x-1 transition-all duration-100" />
                        </button>
                    </div>

                    {/* add quantity and delete button */}

                    <div className="flex items-center justify-end gap-[1rem] w-full xl:w-fit">
                        <div className='flex items-center gap-[0.2rem]'>
                            <button onClick={()=>subtractQuantity()} disabled={cartItem.quantity === 1} className={`group ${cartItem.quantity == 1 ? 'opacity-25' : 'cursor-pointer'} bg-[#fff] p-[0.3rem] rounded-[5px]`}>
                                <Subtract className={`size-5 opacity-50 ${cartItem.quantity > 1 && 'group-hover:opacity-100 group-active:opacity-50'}`} color='#292929'/>
                            </button>

                            <div className='flex items-center justify-center p-[0.5rem] size-[2rem] bg-[#ffdca5] rounded-[5px]'>
                                {(isAddPending || isSubtractPending) ? (
                                    <LoadingSpinner color='#292929' size={15} />
                                ):(
                                    <input type="text" name="item_quantity" id={`item_quantity_${cartItem.id}`} value={cartItem.quantity} readOnly
                                    className='focus:outline-none w-[2rem] text-sm font-bold text-center'
                                    />
                                )}
                            </div>

                            <button onClick={()=>addQuantity()} className='group cursor-pointer bg-[#fff] p-[0.3rem] rounded-[5px]'>
                                <Add className="size-5 opacity-50 group-hover:opacity-100 group-active:opacity-50" color='#292929'/>
                            </button>
                        </div>

                        <button onClick={handleOpenAlert} className='group cursor-pointer p-[0.3rem]  rounded-[5px] transition-all duration-100'>
                            <Delete className='size-5 opacity-50 group-hover:opacity-100 group-active:opacity-50' color='#292929'/>
                        </button>
                    </div>
                </div>
            </div>

            {deleteAlertOpen && (
                <ModalWrapper>
                    <DeleteItemFromCartAlert 
                        filename={cartItem?.metadata?.file_name}
                        closeAlert={()=>setDeleteAlertOpen(false)}
                        setSkipDeleteConfirmation={setSkipDeleteConfirmation}
                        skipDeleteConfirmation={skipDeleteConfirmation}
                        handleDeleteItem={()=>{
                            deleteItem()
                            setDeleteAlertOpen(false);
                        }}
                    />
                </ModalWrapper>
            )}
        </>
    )
}

export default CartItem