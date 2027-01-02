import { Link } from "react-router-dom";
import { useState } from "react";

// icons
import Arrow from '/src/assets/icon/arrow-no-tail.svg?react'
import ArrowTail from '/src/assets/icon/arrow-with-tail.svg?react'; 
import Home from '/src/assets/icon/home.svg?react'

import ModalWrapper from "../../wrapper/ModalWrapper";
import Signup from "../../modal/client/Signup";
import Login from "../../modal/client/Login";
import OrderButton from "./OrderButton";
import NotificationButton from "./NotificationButton";
import { useUserContext } from "../../../context/userContext";
import UserAccountIcon from "./UserAccountIcon";
import CartButton from "./CartButton";

// hooks
import ServiceContainer from "./Services/ServiceContainer";
import { useServiceNames } from "../../../hooks/service.hooks";
import { useLoginContext } from "../../../context/loginContext";
import ProfileModal from "../../modal/client/ProfileModal";

function NavBar () {

    const { 
        user,
        isLoading,
        isAccountDropdownOpen,
        setIsAccountDropdownOpen,
        isProfileOpen,
        setIsProfileOpen 
    } = useUserContext();

    const { 
        loginOpen, 
        signupOpen, 
        handleOpenLogin, 
        handleOpenSignup, 
        closeModal 
    } = useLoginContext();

    const {data: serviceNames = [] } = useServiceNames();


    const [isServoceDropdownOpen, setIsServiceDropdownOpen] = useState<boolean>(false);
    const [isNotifDropdownOpen, setIsNotifDropdownOpen] = useState<boolean>(false);

    // side bar for mobile


    const handleCloseDropdowns = () => {
        setIsNotifDropdownOpen(false);
        setIsServiceDropdownOpen(false);
        setIsAccountDropdownOpen(false);
    }

    
    return (
        <>
            {(isNotifDropdownOpen || isAccountDropdownOpen || isServoceDropdownOpen) && (
                <div onClick={handleCloseDropdowns} className="fixed no-lock-scrolling inset-0 z-10"/>
            )}
            <section className="sticky top-0 backdrop-blur xl:grid xl:grid-cols-3 flex justify-between w-full items-center h-[4rem] py-[0.75rem] px-[1rem] xl:px-[6rem] z-20">

                <div className="hidden xl:flex xl:w-full">
                    <Link to="/" onClick={handleCloseDropdowns} className="flex items-center bg-[#fff0d3] hover:bg-[#ffdca5] p-[0.5rem] gap-[0.3rem] rounded-[10px]">
                        <Home className="size-5" color="#cc4c02"/>
                        <span className="hidden xl:flex text-[16px] text-[#cc4c02] font-bold">Home</span>
                    </Link>
                </div>


                <div className="flex items-center justify-center h-full">
                    <button onClick={()=>setIsServiceDropdownOpen(true)} className="relative group flex items-center h-full hover:bg-[#ffc36d] active:bg-[#ff6b00] gap-[0.5rem] xl:gap-[1rem] xl:px-[0.5rem] rounded-[10px] text-[#272727] cursor-pointer transition-all duration-200">
                        <span className="text-xl xl:text-xl font-bold text-[#292929] text-nowrap">The Raket Print</span>
                        <Arrow className="size-6 rotate-270 -translate-y-0.5" color="#292929"/>
                    </button>

                    {isServoceDropdownOpen && (
                        <ServiceContainer
                            handleCloseDropdowns={handleCloseDropdowns}
                            serviceNames={serviceNames}
                        />
                    )}
                </div>

                <div className="flex xl:hidden">
                    <NotificationButton 
                        isNotifDropdownOpen={isNotifDropdownOpen}
                        setIsNotifDropdownOpen={setIsNotifDropdownOpen}
                        handleCloseDropdowns={handleCloseDropdowns}
                        closeAccount={()=>setIsAccountDropdownOpen(false)}
                    />
                </div>

                <div className="relative hidden xl:flex items-center justify-end xl:w-full h-full gap-[0.5rem] xl:gap-0">
                    <div className="flex items-center border-r border-[#fff]/50 pr-[0.75rem]">
                        <CartButton closeDropdowns={handleCloseDropdowns}/>
                        <OrderButton closeDropdowns={handleCloseDropdowns}/>
                        <NotificationButton 
                            isNotifDropdownOpen={isNotifDropdownOpen}
                            setIsNotifDropdownOpen={setIsNotifDropdownOpen}
                            handleCloseDropdowns={handleCloseDropdowns}
                            closeAccount={()=>setIsAccountDropdownOpen(false)}
                        />
                    </div>
                    

                    {isLoading ? (
                        <div className="w-[2.5rem] h-[2.5rem] bg-[#B1B2B5] rounded-[10px]" />
                    ): user ? (
                        <UserAccountIcon />
                    ):(
                        <div className="flex items-center gap-[0.3rem]">
                            <button onClick={()=>{
                                handleOpenLogin()
                                handleCloseDropdowns()
                            }} className="flex items-center border-2 border-transparent bg-transparent hover:bg-[#ffdca5] active:bg-transparent active:border-transparent px-[1rem] h-[2.5rem] rounded-[10px] cursor-pointer transition-all duration-100">
                                <span className="px-[1rem] text-[14px] text-[#292929] font-bold">Login</span>
                            </button>
                            <button onClick={()=>{
                                handleOpenSignup()
                                handleCloseDropdowns()
                            }} className="group flex items-center gap-[0.3rem] border-2 border-[#ff6b00] bg-[#ff6b00] hover:bg-[#cc4c02] hover:border-[#cc4c02] active:bg-[#9a3902] px-[1rem] h-[2.5rem] rounded-[10px] cursor-pointer transition-all duration-100">
                                <span className="text-[#fff] text-[14px] font-[700]">Get Started</span>
                                <ArrowTail className="size-5 group-hover:translate-x-1 transition-all duration-200" color="#fff" />
                            </button>
                        </div>
                    )}
                </div>
            </section>


            {signupOpen && (
                <ModalWrapper>
                    <Signup 
                        close={closeModal}
                        handleOpenLogin={handleOpenLogin}
                    />
                </ModalWrapper>
            )}

            {loginOpen && (
                <ModalWrapper>
                    <Login 
                        close={closeModal}
                        handleOpenSignup={handleOpenSignup}
                    />
                </ModalWrapper>
            )}

            {isProfileOpen && (
                <ModalWrapper>
                    <ProfileModal 
                        setIsProfileModalOpen={setIsProfileOpen}
                    />
                </ModalWrapper>
            )}
        </>
    )
}

export default NavBar; 