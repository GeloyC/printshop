import { Link } from 'react-router-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';

// icon
import SearchIcon from '/src/assets/icon/search.svg?react'

// hooks
import ServiceListAdmin from './ServiceListAdmin';

// component
import AdminToast from '../../../components/ui/ToastAdmin';
import { useGetAllServiceAdmin } from '../../../hooks/service.hooks';


function ServiceAdmin () {

    const location = useLocation();
    const navigate = useNavigate();

    const [searchParams, setSearchParams] = useSearchParams();
    const service = searchParams.get('name') ?? '';

    const { data: services = [], isLoading } = useGetAllServiceAdmin(service);


    const message = location.state?.message;

    const dismissToast = () => {
        setTimeout(() => {
            navigate(location.pathname, {
                replace: true,
                state: null
            })
        }, 1500)
    };

    if (location.state?.message) {
        dismissToast();
    }

    console.log('searched', services);


    return (
        <>
            <div className="flex flex-col w-full h-full bg-[#fafafa]">

                <div className="flex items-center h-[3.5rem] p-[0.5rem] px-[1rem] gap-[2rem] bg-[#fafafa] border-b border-[#292929]/10">
                    <span className="text-lg text-[#292929] font-bold">Service</span>
                    
                    {/* <Breadcrumb /> */}
                </div>

                <div className='flex flex-col w-full h-[calc(100dvh-3.5rem)] gap-[2rem] p-[1rem] overflow-y-auto thin-scrollbar'>

                    <div className='flex items-center justify-between w-full'>

                        <div className='flex items-center h-[2rem] px-[0.3rem] gap-[0.5rem] border border-[#292929]/25 rounded-[5px]'>
                            <SearchIcon className="size-6" />
                            <input 
                                type="search" 
                                name="" 
                                id="" 
                                value={service}
                                onChange={(e)=>setSearchParams({ name: e.target.value })}
                                placeholder='Search'
                                className='w-[300px] focus:outline-none text-sm text-[#292929] font-bold leading-none'
                            />
                        </div>

                        <Link to={'/admin/service/create'} 
                            className="flex items-center h-full w-fit bg-[#ff6b00] hover:bg-[#cc4c02] active:bg-[#ff6b00] rounded-[5px] px-[0.75rem] gap-[0.3rem] cursor-pointer transition-all duration-100"
                        >
                            {/* <Add className="size-4" color='#fff'/> */}
                            <span className="text-[#fff] leading-none text-sm font-bold">New Service</span>
                        </Link>
                    </div>

                    
                    <ServiceListAdmin 
                        services={services}
                    />
                </div>
            </div>

            {message && (
                <AdminToast 
                    message={message}
                    color='#FF5F15'
                />
            )}
        </>
    )
}

export default ServiceAdmin;