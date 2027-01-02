import { useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';

// icon
import LoginIcon from '/src/assets/icon/login.svg?react';
import ArrowWithTail from '/src/assets/icon/arrow-with-tail.svg?react';
import SettingsIcon from '/src/assets/icon/settings.svg?react';
import DashboardIcon from '/src/assets/icon/dashboard.svg?react';

import { Link } from 'react-router-dom';
import CartButton from './CartButton';
import OrderButton from './OrderButton';
import Home from '/src/assets/icon/home.svg?react'
import UserAccountIcon from './UserAccountIcon';
import ModalWrapper from '../../wrapper/ModalWrapper';
import Signup from "../../modal/client/Signup";
import Login from "../../modal/client/Login";

// context
import { useUserContext } from '../../../context/userContext';
import { useLoginContext } from "../../../context/loginContext";
import { cloudflare_url } from '../../../utils/cloudflarePublicURL';


function NavbarMobile () {

    const location = useLocation();
    const navigate = useNavigate();
    const { 
        user, 
        handleLogout, 
        isAccountDropdownOpen, 
        setIsAccountDropdownOpen,
        setIsProfileOpen,
    } = useUserContext();

    const { 
        loginOpen, 
        signupOpen, 
        handleOpenLogin, 
        handleOpenSignup, 
        closeModal 
    } = useLoginContext();

    const [isNotLoggedIn, setIsNotLoggedIn] = useState<boolean>(false); 
    
    const isHomePage = location.pathname === '/';
    const isOrdersPage = location.pathname === '/order';
    const isCartPage = location.pathname === '/cart'

    const navigateTo = (path: string) => {
        navigate(path);
    }

    return (
        <>
            <div 
                className="sticky bottom-0  
                flex xl:hidden w-full h-[4rem] z-20"
            >
                <div className="grid grid-cols-4 place-items-center w-full h-full p-[0.3rem] bg-[#fafafa] border-t border-[#292929]/10">
                    {/* 
                        Home
                        Orders
                        Cart
                        Account
                    */}
                    <Link to="/" className={`flex flex-col items-center justify-center gap-[0.2rem] w-full h-full rounded-full ${isHomePage ? 'bg-[#e6e6e6]' : 'active:bg-[#B1B2B5]'}`}>
                        <Home className="size-6" color="#404040" />
                        <span className='text-xs text-[#292929] font-bold leading-none'>Home</span>
                    </Link>

                    <div onClick={()=>navigateTo("/order")} className={`flex flex-col items-center justify-center gap-[0.2rem] w-full h-full rounded-full ${isOrdersPage ? 'bg-[#e6e6e6]' : 'active:bg-[#B1B2B5]'}`}>
                        <OrderButton />
                        <span className='text-xs text-[#292929] font-bold leading-none'>Orders</span>
                    </div>

                    <div onClick={()=>navigateTo("/cart")} className={`flex flex-col items-center justify-center gap-[0.2rem] w-full h-full rounded-full ${isCartPage ? 'bg-[#e6e6e6]' : 'active:bg-[#B1B2B5]'}`}>
                        <CartButton />
                        <span className='text-xs text-[#292929] font-bold leading-none'>Cart</span>
                    </div>

                    {user ? (
                        <div onClick={() => setIsAccountDropdownOpen(true)} className={`flex flex-col items-center justify-center gap-[0.2rem] w-full h-full`}>
                            <UserAccountIcon />
                            <span className='text-xs text-[#292929] font-bold leading-none'>Account</span>
                        </div>
                    ):(
                        <button onClick={() => setIsNotLoggedIn(true)} type='button' className={`flex flex-col items-center justify-center gap-[0.2rem] w-full h-full`}>
                            <LoginIcon className="size-6" color='#292929' />
                            <span className='text-xs text-[#292929] font-bold leading-none'>Login</span>
                        </button>
                    )}
                </div>
            </div>

            {isAccountDropdownOpen && (
                <>
                    <div onClick={()=>setIsAccountDropdownOpen(open => !open)} className='lock-scrolling xl:no-lock-scrolling xl:hidden fixed inset-0 bg-[#292929]/50 z-20' />
                    <div className='move-to-left fixed top-0 right-0 flex xl:hidden flex-col justify-between w-[75%] h-[100dvh] bg-[#fafafa] z-30'>
                        <div className='flex flex-col w-full'>
                            <div className='flex flex-col p-[1rem] w-full border-b border-[#292929]/10'>
                                <div className='flex size-[2.5rem] mb-[0.5rem] rounded-full overflow-hidden'>
                                    {user?.profile_url
                                        ? (
                                            <img src={`${cloudflare_url}${user.profile_url}`} alt="profile photo" className="w-full h-full object-cover" />
                                        )
                                        : (
                                            <span className='text-[50%] text-[#292929] font-bold leading-none'>
                                                {user?.name.split('')[0].toUpperCase()}
                                            </span>
                                        )
                                    }
                                </div>
                                <span className='text-sm text-[#292929] font-bold'>{user?.name}</span>
                                <span className='text-sm text-[#292929]'>{user?.email}</span>
                            </div>

                            <div className='flex flex-col w-full'>
                                <button onClick={()=>{
                                    setIsProfileOpen(true);
                                    setIsAccountDropdownOpen(false);
                                }} className='flex items-center gap-[0.5rem] p-[1rem] active:bg-[#e6e6e6]'>
                                    <SettingsIcon className="size-5" color="#292929"/>
                                    <span className='text-md text-[#292929] font-bold leading-none'>Profile</span>
                                </button>

                                <Link to={"/admin/orders"} className='flex items-center gap-[0.5rem] p-[1rem] active:bg-[#e6e6e6]'>
                                    <DashboardIcon className="size-5" color="#292929"/>
                                    <span className='text-md text-[#292929] font-bold leading-none'>Dashboard</span>
                                </Link>
                            </div>
                        </div>

                        <button onClick={()=>handleLogout()} className='flex p-[1rem] active:bg-[#e6e6e6]'>
                            <span className='text-md text-[#292929] font-bold leading-none'>Sign Out</span>
                        </button>
                    </div>
                </>
            )}

            {isNotLoggedIn && (
                <>
                    <div onClick={()=>setIsNotLoggedIn(open => !open)} className='fixed inset-0 bg-[#292929]/50 z-20' />
                    <div className='fixed bottom-0 flex flex-col w-full h-[25%] bg-[#fafafa] z-30 p-[1.5rem] gap-[0.5rem] rounded-t-[25px]'>
                        <button 
                            onClick={() => {
                                handleOpenSignup();
                                setIsNotLoggedIn(false);
                            }} 
                            className='flex items-center justify-center w-full py-[1rem] gap-[0.5rem] bg-[#ff6b00] active:bg-[#cc4c02] rounded-[15px]'
                        >
                            <span className='text-sm text-[#fafafa] font-bold leading-none'>Create account</span>
                            <ArrowWithTail className="size-5" color="#fafafa" />
                        </button>

                        <button 
                            onClick={() => {
                                handleOpenLogin();
                                setIsNotLoggedIn(false);
                            }} 
                            className='flex justify-center w-full py-[1rem] active:bg-[#e6e6e6] rounded-[15px]'
                        >
                            <span className='text-sm text-[#292929] font-bold leading-none'>Login instead</span>
                        </button>
                    </div>
                </>
            )}

            {loginOpen && (
                <ModalWrapper>
                    <Login 
                        close={closeModal}
                        handleOpenSignup={handleOpenSignup}
                    />
                </ModalWrapper>
            )}

            {signupOpen && (
                <ModalWrapper>
                    <Signup 
                        close={closeModal}
                        handleOpenLogin={handleOpenLogin}
                    />
                </ModalWrapper>
            )}

        </>
    )
}


export default NavbarMobile;