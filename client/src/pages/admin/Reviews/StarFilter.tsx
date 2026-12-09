
import StarIcon from '/src/assets/icon/star-rating.svg?react';


function StarFilter () {

    return (
        <div className="flex items-center gap-[0.3rem]">
            <button className="flex items-center p-[0.5rem] gap-[0.3rem] bg-[#fafafa] hover:bg-[#e6e6e6] active:bg-[#fafafa] rounded-[0.5rem] border border-[#292929]/15 cursor-pointer">
                <StarIcon className='size-5' color='#ffde00'/>
                <span className="text-sm text-[#292929] font-bold leading-none">5 Stars</span>
            </button>

            <button className="flex items-center p-[0.5rem] gap-[0.3rem] bg-[#fafafa] hover:bg-[#e6e6e6] active:bg-[#fafafa] rounded-[0.5rem] border border-[#292929]/15 cursor-pointer">
                <StarIcon className='size-5' color='#ffde00'/>
                <span className="text-sm text-[#292929] font-bold leading-none">4 Stars</span>
            </button>

            <button className="flex items-center p-[0.5rem] gap-[0.3rem] bg-[#fafafa] hover:bg-[#e6e6e6] active:bg-[#fafafa] rounded-[0.5rem] border border-[#292929]/15 cursor-pointer">
                <StarIcon className='size-5' color='#ffde00'/>
                <span className="text-sm text-[#292929] font-bold leading-none">3 Stars</span>
            </button>

            <button className="flex items-center p-[0.5rem] gap-[0.3rem] bg-[#fafafa] hover:bg-[#e6e6e6] active:bg-[#fafafa] rounded-[0.5rem] border border-[#292929]/15 cursor-pointer">
                <StarIcon className='size-5' color='#ffde00'/>
                <span className="text-sm text-[#292929] font-bold leading-none">2 Stars</span>
            </button>

            <button className="flex items-center p-[0.5rem] gap-[0.3rem] bg-[#fafafa] hover:bg-[#e6e6e6] active:bg-[#fafafa] rounded-[0.5rem] border border-[#292929]/15 cursor-pointer">
                <StarIcon className='size-5' color='#ffde00'/>
                <span className="text-sm text-[#292929] font-bold leading-none">1 Stars</span>
            </button>
        </div>
    )
}

export default StarFilter;