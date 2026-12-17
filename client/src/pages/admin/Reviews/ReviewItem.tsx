import { Link } from "react-router-dom";

import type { Review } from "../../../types/review.type";
import { formatDate } from "../../../utils/formatDate";

import StarIcon from '/src/assets/icon/star-rating.svg?react'

type ReviewItemProp = {
    review: Review
}

function ReviewItem ({
    review
}: ReviewItemProp) {

    return (
        <div key={review.uuid} className="flex flex-col items-start justify-between gap-[1rem] w-[475px] h-fit p-[1rem] bg-[#fafafa] shadow-xs rounded-[10px] border border-[#292929]/15 break-inside-avoid mb-[0.5rem]">

            <div className="flex flex-col w-full gap-[0.5rem]">
                <div className="flex flex-col w-full gap-[0.3rem]">
                    <span className="text-md text-[#292929] font-bold leading-tight">
                        { review.is_anonymous
                            ? 'Anonymous'
                            : review.customer_name
                        }
                    </span>

                    <Link 
                        to={`/admin/orders/${review.reference_number}`} 
                        className="text-sm text-[#292929]/50 hover:text-[#292929] hover:underline active:text-[#292929] leading-tight transition-all duration-100"
                    >
                        {review.reference_number}
                    </Link>
                </div>
                    
                <span className="text-sm text-[#292929] leading-tight">{review.message}</span>
            </div>

            <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-[0.3rem]">
                    {Array.from({ length:review.rating }, (_,index) => (
                        <StarIcon key={index} className="size-5" color="#ffde00"/>
                    ))}
                </div>

                <span className="text-sm text-[#292929]/50 leading-tight">{formatDate(String(review.created_at))}</span>
            </div>
        </div>
    )
}

export default ReviewItem;