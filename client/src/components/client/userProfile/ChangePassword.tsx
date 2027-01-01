
import { useState } from "react";

// icons
import Check from '/src/assets/icon/check.svg?react'
import { useChangePassword } from "../../../hooks/user.hooks";

type ChangePasswordProp = {
    cancelChangePassword: () => void
}

function ChangePassword ({
    cancelChangePassword
}: ChangePasswordProp) {

    const [currentPassword, setCurrentPassword] = useState<string>('');
    const [newPassword, setNewPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');

    // const min8 = /[a-zA-Z0-9]{8,}/.test(newPassword);
    const min8 = newPassword.split('').length >= 8;
    const mixedCase = /^(?=.*?[a-z])(?=.*?[A-Z])/.test(newPassword); 
    const withNum = /^(?=.*\d)/.test(newPassword);

    const isSimilar = newPassword && confirmPassword && newPassword === confirmPassword;

    const { mutate: changePassword, isPending: changePasswordPending } = useChangePassword();

    const handleChangePassword = () => {
        // submit 
        // new_password & new_password_confirmation
        const payload = {
            current_password: currentPassword,
            new_password: newPassword,
            new_password_confirmation: confirmPassword
        };

        console.log('check payload: ', payload);

        changePassword(payload);
        cancelChangePassword();
    }

    return (
        <div className="flex flex-col w-full gap-[0.5rem]">
            <div className="flex flex-col w-full">
                <span className="text-xs font-bold text-[#404040] cursor-default">Current password</span>
                <input 
                    type="password" 
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className={`outline-none bg-[#f2f2f2] text-sm text-[#292929] font-bold w-full p-[0.5rem] border border-[#292929]/15 rounded-[10px] focus:border-[#292929]/50 mt-[0.3rem]`}    
                />
            </div>

            <div className="flex flex-col w-full mt-[1rem]">
                <div className="flex items-center gap-[0.3rem]">
                    <span className={`text-xs font-bold text-[#404040] cursor-default`}>New password</span>
                </div>

                <input 
                    type="password" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className={`outline-none bg-[#f2f2f2] text-sm text-[#292929] font-bold w-full p-[0.5rem] border border-[#292929]/15 rounded-[10px] focus:border-[#292929]/50 mt-[0.3rem]`}    
                />

                <div className={`flex flex-col w-full gap-[0.5rem] mt-[0.5rem] mb-[1rem]  rounded-[5px] transition-all duration-200`}>
                    <div className='flex items-center gap-[0.3rem]'>
                        <Check className='size-3' color={mixedCase ? '#498d49' : '#292929'} />
                        <span className={`text-xs ${mixedCase ? 'text-[#498d49]' : 'text-[#292929]'} leading-none`}>Password contains uppercase and lower case letters</span>
                    </div>

                    <div className='flex items-center gap-[0.3rem]'>
                        <Check className='size-3' color={withNum ? '#498d49' : '#292929'}/>
                        <span className={`text-xs ${withNum ? 'text-[#498d49]' : 'text-[#292929]'} leading-none`}>Password contains number</span>
                    </div>

                    <div className='flex items-center gap-[0.3rem]'>
                        <Check className='size-3' color={min8 ? '#498d49' : '#292929'} />
                        <span className={`text-xs ${min8 ? 'text-[#498d49]' : 'text-[#292929]'} leading-none`}>Password have minimum of 8 characters</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col w-full">
                <div className="flex items-center gap-[0.3rem]">
                    <span className={`text-xs font-bold ${isSimilar ? 'text-[#498d49]' : 'text-[#404040]' } cursor-default`}>Confirm password</span>
                    {isSimilar && (
                        <Check className="size-4" color="#498d49"/>
                    )}
                </div>
                <input 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`outline-none bg-[#f2f2f2] text-sm  font-bold w-full p-[0.5rem] border ${isSimilar ? 'text-[#498d49] border-[#498d49]/50 focus:border-[#498d49]' : 'text-[#292929] border-[#292929]/15 focus:border-[#292929]/50'} rounded-[10px]  mt-[0.3rem]`}    
                />
            </div>

            <div className="flex w-full justify-end items-center gap-[0.5rem] mt-[1rem]">
                <button 
                    onClick={cancelChangePassword}
                    className={`flex p-[0.75rem] rounded-[10px] hover:bg-[#e6e6e6] px-[1rem] cursor-pointer transition-all duration-100`}
                >
                    <span className="text-sm text-[#292929] font-bold leading-none">
                        Cancel
                    </span>
                </button>

                <button 
                    onClick={handleChangePassword}
                    className={`flex p-[0.75rem] rounded-[10px] bg-[#292929] px-[1rem] cursor-pointer`}
                >
                    <span className="text-sm text-[#fafafa] leading-none">
                        {changePasswordPending 
                            ? 'Updating...'
                            : 'Update Password'
                        }
                    </span>
                </button>
            </div>
        </div>
    )
}

export default ChangePassword;