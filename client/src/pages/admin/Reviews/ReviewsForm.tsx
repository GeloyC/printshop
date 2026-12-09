
import { useGetReviews } from '../../../hooks/reviews/review.hook';
import StarIcon from '/src/assets/icon/star-rating.svg?react';

function ReviewsForm () {

    const { data: reviews = [] } = useGetReviews();

    return (
        <div className="flex flex-col w-full h-full bg-[#f2f2f2] gap-[1rem]">
            <div className="flex items-center justify-between h-[3.5rem] p-[0.5rem] px-[1rem] bg-[#fafafa] border-b border-[#292929]/10">
                <span className="text-lg text-[#292929] font-bold">Customer Reviews</span>
            </div>

            <div className='flex flex-col w-full px-[1rem] h-[calc(100dvh-3rem)]'>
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


                <div className='flex flex-col'>
                    {reviews.map((review:any) => (
                        <span>{review.message}</span>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ReviewsForm;