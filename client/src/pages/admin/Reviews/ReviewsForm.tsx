
import Breadcrumb from '../../../components/Breadcrumb';
import { useGetReviews } from '../../../hooks/reviews/review.hook';
import ReviewItem from './ReviewItem';
import StarFilter from './StarFilter';

function ReviewsForm () {

    const { data: reviews = [] } = useGetReviews();

    return (
        <div className="reltive flex flex-col w-full h-full bg-[#f2f2f2]">
            <div className="sticky top-0 flex items-center justify-between h-[3.5rem] p-[0.5rem] px-[1rem] bg-[#fafafa] border-b border-[#292929]/10">
                <span className="text-lg text-[#292929] font-bold">Customer Reviews</span>
            </div>


            <div className='flex flex-col w-full p-[1rem] h-[calc(100dvh-3.5rem)] overflow-y-auto thin-scrollbar gap-[1rem]'>
                <Breadcrumb />  
                
                <StarFilter />

                <div className='columns-1 sm:columns-2 lg:columns-3 h-full w-full gap-[0.5rem]'>
                    {reviews.map((review:any) => (
                        <ReviewItem 
                            review={review}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default ReviewsForm;