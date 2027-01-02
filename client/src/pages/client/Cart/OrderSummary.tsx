
/*
* If a user is not logged in, an alert window must pop once the 'Confirm Order button' is clicked
* Files and configurations for each must not be wiped during login and must continue normally after successfully login
*/

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

import { useNavigate } from "react-router-dom";
import currencyFormat from "../../../utils/currencyFormat";
import type { CartItemType } from "../../../types/file.type";

import { checkoutItems } from "../../../api/order.api";
import { useUserContext } from "../../../context/userContext";
import LoadingSpinner from "../../../components/ui/LoadingSpinner/LoadingSpinner";


import ExclamationIcon from '/src/assets/icon/exclamation-mark.svg?react';

type OrderSummaryProp = {
    fileQuantity: number
    subTotalPrice: number
    cartItems: CartItemType[]
}

function OrderSummary ({ 
    fileQuantity, 
    subTotalPrice, 
    cartItems 
}: OrderSummaryProp) {

    const { user } = useUserContext();
    const navigate = useNavigate();

    const handleConfirmOrder = () => {
        navigate('/order-confirmation', {
            state: {
                orders: cartItems
            }
        })
    }

    //  TODO -- send to orders table:
    //  user_id
    //  service_id --> get the service_id using the slug from CartItems 'SELECT id FROM     services WHERE slug = cartItems.slug'
    //  create reference_number on Laravel
    //  send the cartItems data to order_items table
    const queryClient = useQueryClient();
    const handleCheckout = useMutation({
        mutationFn: async () => {
            return await checkoutItems(cartItems);
        },
        onSuccess: () => Promise.all([
            queryClient.invalidateQueries({ queryKey: ['cart', user?.id] }),
            queryClient.invalidateQueries({ queryKey: ['order-placed-count'] }),
            queryClient.invalidateQueries({ queryKey: ['notifications', user?.id] }),
            handleConfirmOrder()
        ])
        , onError: (err: unknown) => {
            if (axios.isAxiosError(err)) {
                console.error('Message:', err.message);
                console.error('Status:', err.response?.status);
                console.error('Response:', err.response?.data);
                console.error('Request:', err.request);
            } else {
                console.error(err);
            }
        }
    });

    const isAdmin = user?.role === 'admin';
    const isDisabled = 
        isAdmin || 
        cartItems.length === 0;


    return (
        <section className="sticky bottom-[4rem] xl:static xl:top-0 flex flex-col w-full bg-[#fff] xl:bg-transparent border-t border-[#292929]/20 xl:border-transparent p-[1rem] xl:p-0 z-10">
            <span className="text-md xl:text-2xl text-[#292929] text-left font-bold leading-none">Order summary</span>

            <div className="flex items-center justify-between py-[0.5rem] w-full">
                <span className="text-sm xl:text-lg text-[#292929] opacity-80">Total ({fileQuantity}x)</span>
                <span className="text-sm xl:text-lg text-[#292929] font-bold">{currencyFormat(Number(subTotalPrice))}</span>
            </div>

            <button 
                disabled={isDisabled}
                onClick={() => handleCheckout.mutate()} 
                className={`flex items-center justify-center self-end gap-[0.3rem] bg-[#ff6b00] 
                    ${isDisabled
                        ? 'opacity-50 cursor-not-allowed'
                        : 'hover:bg-[#cc4c02] active:bg-[#ff6b00] cursor-pointer'
                    } w-fit xl:w-full py-[0.5rem] px-[1rem] xl:px-0 rounded-[5px] transition-all duration-200`}
            >
                {handleCheckout.isPending ? (
                    <>
                        <span className="text-sm xl:text-md text-[#fff]">Confirming...</span>
                        <LoadingSpinner size={15} color="#FFF" />
                    </>
                ): (
                    <span className="text-sm xl:text-md text-[#fff]">Confirm Order</span>
                )}
            </button>
            
            {isAdmin && (
                <div className="flex items-center justify-center w-full gap-[0.5rem]">
                    <div className="flex items-center justify-center rounded-full bg-[#b90000] p-[0.2rem]">
                        <ExclamationIcon className="size-2" color="#fafafa"/>
                    </div>
                    <span className="text-xs text-[#b90000] font-bold leading-none">Placing an order is disabled for Admin user.</span>
                </div>
            )}
        </section>
    )
}

export default OrderSummary;