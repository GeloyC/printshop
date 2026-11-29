

type CancelModalAlertProp = {
    cancel: () => void
}

function CancelModalAlert ({
    cancel
}: CancelModalAlertProp) {

    return (
        <div className="fade-up flex flex-col w-[400px] rounded-[15px] bg-[#fafafa] p-[2rem] gap-[1.5rem]">
            <span className="text-2xl font-bold leading-none text-[#292929]">Do you want to cancel this order?</span>

            <p className="flex leading-normal opacity-75">
                By cancelling, the file you uploaded will be completely deleted from our system.
            </p>

            <div className="flex items-center justify-end w-full gap-[0.5rem]">
                <button onClick={cancel} className={`p-[0.75rem] px-[1rem] rounded-[10px] hover:bg-[#e6e6e6] active:bg-transparent cursor-pointer`}>
                    <span className="text-sm text-[#292929] font-bold leading-none">Cancel</span>
                </button>
                
                <button className={`p-[0.75rem] px-[1rem] rounded-[10px] bg-[#ff0000] hover:bg-[#b90000] active:bg-[#ff0000] cursor-pointer`}>
                    <span className="text-sm text-[#fafafa] font-bold leading-none">Confirm cancellation</span>
                </button>
            </div>
        </div>
    )
}


export default CancelModalAlert;