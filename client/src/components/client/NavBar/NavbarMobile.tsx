import { useLocation } from 'react-router-dom';

// icon
import { Link } from 'react-router-dom';
import CartButton from './CartButton';
import OrderButton from './OrderButton';
import Home from '/src/assets/icon/home.svg?react'
import UserAccountIcon from './UserAccountIcon';
import { useUserContext } from '../../../context/userContext';


function NavbarMobile () {

    const location = useLocation();
    const { user, isAccountDropdownOpen, setIsAccountDropdownOpen } = useUserContext();

    const isHomePage = location.pathname === '/';
    const isOrdersPage = location.pathname === '/order';
    const isCartPage = location.pathname === '/cart'

    return (
        <>
            <div 
                className="fixed bottom-4 left-1/2 -translate-x-1/2 
                flex xl:hidden w-full h-[3.5rem] z-20 px-[0.5rem]"
            >
                <div className="grid grid-cols-4 place-items-center w-full h-full p-[0.3rem] bg-[#fafafa] shadow-xl rounded-full">
                    {/* 
                        Home
                        Orders
                        Cart
                        Account
                    */}
                    <Link to="/" className={`flex flex-col items-center justify-center gap-[0.2rem] w-full h-full ${isHomePage && 'rounded-full bg-[#e6e6e6]'}`}>
                        <Home className="size-6" color="#404040" />
                        <span className='text-xs text-[#292929] font-bold leading-none'>Home</span>
                    </Link>

                    <div className={`flex flex-col items-center justify-center gap-[0.2rem] w-full h-full ${isOrdersPage && 'rounded-full bg-[#e6e6e6]'}`}>
                        <OrderButton />
                        <span className='text-xs text-[#292929] font-bold leading-none'>Orders</span>
                    </div>

                    <div className={`flex flex-col items-center justify-center gap-[0.2rem] w-full h-full ${isCartPage && 'rounded-full bg-[#e6e6e6]'}`}>
                        <CartButton />
                        <span className='text-xs text-[#292929] font-bold leading-none'>Cart</span>
                    </div>

                    <div className={`flex flex-col items-center justify-center gap-[0.2rem] w-full h-full`}>
                        <UserAccountIcon />
                        <span className='text-xs text-[#292929] font-bold leading-none'>Account</span>
                    </div>
                </div>
            </div>

            {isAccountDropdownOpen && (
                <>
                    <div onClick={()=>setIsAccountDropdownOpen(open => !open)} className='fixed inset-0 bg-[#292929]/50 z-10' />
                    <div className='fixed top-0 right-0 flex flex-col w-[75%] h-[100dvh] bg-[#fafafa] z-30'>
                        
                    </div>
                </>
            )}

        </>
    )
}


export default NavbarMobile;