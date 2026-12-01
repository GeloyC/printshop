import { useCancelOrder } from "../../../hooks/orders/order.hook";


type CancelModalAlertProp = {
    referenceNumber?: string
    cancel: () => void
}

function CancelModalAlert ({
    referenceNumber,
    cancel
}: CancelModalAlertProp) {

    const { mutateAsync: cancelOrder, isPending:cancelOrderPending } = useCancelOrder(referenceNumber);

    const handleCancelOrder = async () => {
        try {
            await cancelOrder();
            cancel();
        } catch (err) {
            console.error('failed to cancel order');
        }
    }

    return (
        <div className="fade-up flex flex-col w-[400px] rounded-[15px] bg-[#fafafa] p-[2rem] gap-[1.5rem]">
            <span className="text-2xl font-bold leading-none text-[#292929]">Are you sure you want to cancel this order?</span>

            <p className="flex leading-normal opacity-75">
                By cancelling this order, your uploaded file will be completely deleted from our system. 
            </p>

            <div className="flex items-center justify-end w-full gap-[0.5rem]">
                <button onClick={cancel} className={`p-[0.75rem] px-[1rem] rounded-[10px] hover:bg-[#e6e6e6] active:bg-transparent cursor-pointer`}>
                    <span className="text-sm text-[#292929] font-bold leading-none">Cancel</span>
                </button>
                
                <button onClick={handleCancelOrder} disabled={cancelOrderPending} className={`p-[0.75rem] px-[1rem] rounded-[10px] bg-[#ff0000] ${cancelOrderPending ? 'cursor-not-allowed opacity-50' : 'hover:bg-[#b90000] active:bg-[#ff0000] cursor-pointer'}`}>
                    {cancelOrderPending 
                        ? <span className="text-sm text-[#fafafa] font-bold leading-none">Confirming...</span>
                        : <span className="text-sm text-[#fafafa] font-bold leading-none">Confirm cancellation</span>
                    }
                    
                </button>
            </div>
        </div>
    )
}


export default CancelModalAlert;