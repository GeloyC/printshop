
import { Link } from "react-router-dom";
import Cart from '/src/assets/icon/cart.svg?react'
import { useUserContext } from "../../../context/userContext";
import { useGetCartItemCount } from "../../../hooks/cart.hooks";

type CartButtonProp = {
    closeDropdowns?: ()=>void
}
function CartButton ({ closeDropdowns }:CartButtonProp) {

    const { user } = useUserContext();
    const { data: cartCount } = useGetCartItemCount(user?.id);

    return (
        <div onClick={closeDropdowns} className='relative'>
            <Link to="/cart" className={`relative flex items-center justify-center xl:size-[2.5rem] hover:bg-[#ffdca3] active:bg-transparent rounded-[10px] cursor-pointer transition-all duration-100`}>
                <div className="flex items-center gap-[0.3rem]">
                    <Cart className="size-6 opacity-80"  />
                    {/* <span className="text-[14px] text-[#fff] font-bold leading-none">Cart</span>  */}
                </div>

                {cartCount >= 1 && (
                    <div className='absolute bottom-2 left-4 xl:bottom-6 xl:left-6 size-[1.2rem] flex items-center justify-center bg-[#ff6b00] rounded-full z-10'>
                        <span className='text-[#fff] text-[12px] font-bold leading-none'>
                            { user && cartCount > 9 
                                ? '9+'
                                : cartCount
                            }
                        </span>
                    </div>
                )}
            </Link>
        </div>
    )
}

export default CartButton;