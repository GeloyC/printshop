import { useState } from 'react';

// icon
import CloseIcon from '/src/assets/icon/close.svg?react'
import StarIcon from '/src/assets/icon/star-rating.svg?react'
import StarOutlineIcon from '/src/assets/icon/star-rating-outline.svg?react'
import { useEffect } from 'react';
import { useSendReview } from '../../../hooks/reviews/review.hook';
import { useUserContext } from '../../../context/userContext';
import LoadingSpinner from '../../ui/LoadingSpinner/LoadingSpinner';

type ReviewModalProp = {
    close: () => void,
    orderItemId: string
}

function ReviewModal ({
    close,
    orderItemId
}: ReviewModalProp) {

    const {user} = useUserContext();
    const [selectedRate, setSelectedRate] = useState<number>(0);
    const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
    const [message, setMessage] = useState<string>('');

    const starRating = [
        { rating: 1, icon: StarIcon },
        { rating: 2, icon: StarIcon },
        { rating: 3, icon: StarIcon },
        { rating: 4, icon: StarIcon },
        { rating: 5, icon: StarIcon }
    ];

    const handleSelectRating = (rating: number) => {
        setSelectedRate(rating)
    }

    const { mutate:sendReview, isPending:sendReviewPending } = useSendReview();

    const handleSendReview = () => {
        const payload = {
            user_id: isAnonymous ? null : user.id,
            order_id: orderItemId,
            is_anonymous: isAnonymous,
            message: message ?? null,
            rating: selectedRate
        }

        sendReview(payload);
        close();
    }

    

    return (
        <div className="fade-up flex flex-col p-[2rem] w-[400px] bg-[#fafafa] rounded-[15px] gap-[1rem]">
            <span className="text-xl text-[#292929] font-bold">Share Your Experience</span>

            <div className='flex flex-col w-full gap-[2rem]'>
                <div className='flex flex-col items-start gap-[0.5rem]'>
                    <span className='text-sm font-bold text-[#292929] leading-normal'>How would you rate your overall experience?</span>

                    <div className='flex items-center gap-[0.3rem] w-full'>
                        {starRating.map((star) => {
                            const Icon = star.icon;
                            const current = star.rating <= selectedRate;

                            return (
                                <button
                                    key={star.rating} 
                                    onClick={()=>handleSelectRating(star.rating)}
                                    className='cursor-pointer'
                                >   
                                    {current
                                        ? <Icon className="size-12 hover:-translate-y-1 active:translate-y-0 transition-all duration-100" color='#ffde00'/>
                                        : <StarOutlineIcon className="size-12 hover:-translate-y-1 active:translate-y-0 transition-all duration-100" color='#ffde00'/>
                                    }
                                </button>
                            )
                        })}
                    </div>  
                </div>

                <div className='flex flex-col w-full gap-[0.3rem]'>
                    <span className='text-sm font-bold text-[#292929] leading-none'>Tell us about your experience</span>
                    <textarea 
                        name="" 
                        id="" 
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className='border border-[#f2f2f2] bg-[#f2f2f2] rounded-[10px] focus:outline-none focus:border-[#ff6b00] text-sm p-[0.5rem]'
                        placeholder='Share your thoughts about our service, print quality, and overall experience...'
                    ></textarea>

                    <div className='flex items-center gap-[0.3rem]'>
                        <input 
                            type="checkbox" 
                            name="is_anonymous" 
                            id="is_anonymous" 
                            className='cursor-pointer' 
                            checked={isAnonymous}
                            onChange={(e)=>setIsAnonymous(e.target.checked)}
                        />
                        <label 
                            htmlFor="is_anonymous"
                            className='text-sm text-[#292929]/75 cursor-pointer'
                        >
                            Send as anonymous   
                        </label>
                    </div>
                </div>

            </div>

            <div className='flex items-center justify-end w-full gap-[0.3rem] mt-[1rem]'>
                <button 
                    onClick={close}
                    className='flex p-[0.75rem] hover:bg-[#e6e6e6] active:bg-transparent rounded-[10px] cursor-pointer'
                >
                    <span className='text-md text-[#292929] font-bold leading-none'>Cancel</span>
                </button>

                <button
                    onClick={handleSendReview}
                    className='flex p-[0.75rem] bg-[#ff6b00] hover:bg-[#cc4c02] active:bg-[#ff6b00] rounded-[10px] cursor-pointer'
                >
                    <span className='text-md text-[#fafafa] font-bold leading-none'>Send review</span>
                    {sendReviewPending && (
                        <LoadingSpinner size={15} color='#ffffff' />
                    )}
                </button>
            </div>
        </div>
    )
}

export default ReviewModal;