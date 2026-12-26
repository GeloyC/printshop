
// components
import ServiceList from "./ServiceList";
import { useServices } from "../../../hooks/service.hooks";

function Home () {

    const { data: services=[] } = useServices();

    return (
        <div className="flex flex-col w-full h-full items-center justify-start gap-[2rem] px-[6rem] mb-[2rem]">
            
            <div className='flex flex-col items-center justify-center w-full gap-[2rem] py-[4rem]'>
                <h1 className='text-8xl text-[#292929] text-center font-[900] leading-none'>Your Neighborhood <br/> Printing Partner.</h1>
                <span className='text-2xl text-[#292929] text-center font-[500] opacity-90'>Send us your files online and pick up your freshly printed documents at your convenience. <br/> Making printing easier for everyone in the neighborhood.</span>
            </div>

            
            <ServiceList services={services}/>
        </div>
    )
}
export default Home 