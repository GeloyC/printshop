
// components
import ServiceList from "./ServiceList";
import { useServices } from "../../../hooks/service.hooks";

function Home () {

    const { data: services=[] } = useServices();

    return (
        <div className="flex flex-col w-full flex-1 items-center justify-start gap-[2rem] xl:px-[6rem] mb-[6rem] px-[1rem]">
            
            <div className='flex flex-col items-center justify-center w-full h-[50dvh] xl:h-fit gap-[1rem] xl:gap-[2rem] py-[1rem] xl:py-[4rem]'>
                <h1 className='text-4xl xl:text-8xl text-[#292929] text-center font-[900] leading-none'>Your Neighborhood <br/> Printing Partner.</h1>
                <span className='text-sm xl:text-2xl text-[#292929] text-center font-[500] opacity-90'>Send us your files online and pick up your freshly printed documents at your convenience.</span>
            </div>

            
            <ServiceList services={services}/>
        </div>
    )
}
export default Home 