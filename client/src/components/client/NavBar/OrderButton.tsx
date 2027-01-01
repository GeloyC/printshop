import { Link } from 'react-router-dom';


// icon
import Folder from '/src/assets/icon/folder.svg?react'
import { useGetOrderPlacedCount } from '../../../hooks/order.hook';
import { useUserContext } from '../../../context/userContext';

type OrderButtonProp = {
    closeDropdowns?: ()=>void
}

function OrderButton ({closeDropdowns}:OrderButtonProp) {

    const { user } = useUserContext();
    const { data: orderCount } = useGetOrderPlacedCount();

    return (
        <div onClick={closeDropdowns} className='relative'>
            <Link to="/order" className={`relative flex items-center justify-center xl:size-[2.5rem] hover:bg-[#ffdca3] active:bg-transparent rounded-[10px] cursor-pointer transition-all duration-100`}>
                <div className="flex items-center gap-[0.3rem]">
                    <Folder className="size-6 opacity-80" />
                    {/* <span className="text-[14px] text-[#292929] font-bold leading-none">Folder</span> */}
                </div>

                {orderCount > 0 && user && (
                    <div className='absolute bottom-2 left-4 xl:bottom-6 xl:left-6 size-[1.2rem] flex items-center justify-center bg-[#ff6b00] rounded-full z-10'>
                        <span className='text-[#fff] text-xs font-bold leading-none'>
                            {user && orderCount}
                        </span>
                    </div>
                )}
            </Link>
        </div>
    )
}

export default OrderButton;