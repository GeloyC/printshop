
import Breadcrumb from '../../../components/Breadcrumb';
import { useGetReviews } from '../../../hooks/reviews/review.hook';
import StarFilter from './StarFilter';

function ReviewsForm () {

    const { data: reviews = [] } = useGetReviews();

    return (
        <div className="flex flex-col w-full h-full bg-[#f2f2f2] gap-[1rem]">
            <div className="flex items-center justify-between h-[3.5rem] p-[0.5rem] px-[1rem] bg-[#fafafa] border-b border-[#292929]/10">
                <span className="text-lg text-[#292929] font-bold">Customer Reviews</span>
            </div>


            <div className='flex flex-col w-full px-[1rem] h-[calc(100dvh-3rem)] gap-[1rem]'>
                <Breadcrumb />  

                
                <StarFilter />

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