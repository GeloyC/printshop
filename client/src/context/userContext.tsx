
import { createContext, useContext, useState, type SetStateAction } from 'react';

import type { UserType } from '../types/user.type';
import { useGetUser } from '../hooks/user.hooks';

type UserContextType = {
    user: UserType | null | undefined,
    isLoading: boolean,
    isProfileOpen: boolean,
    setIsProfileOpen: React.Dispatch<SetStateAction<boolean>>,
    isAccountDropdownOpen: boolean,
    setIsAccountDropdownOpen: React.Dispatch<SetStateAction<boolean>>,
}


export const UserContext = createContext<UserContextType|null>(null);


export const UserContextProvider = ({ children }: {children: React.ReactNode}) => {
    
    const { data: user, isLoading } = useGetUser();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isAccountDropdownOpen, setIsAccountDropdownOpen] = useState<boolean>(false);

    return (
        <UserContext.Provider value={{ 
            user: user,
            isLoading,
            isProfileOpen,
            setIsProfileOpen,
            isAccountDropdownOpen,
            setIsAccountDropdownOpen,
        }} >
            { children }
        </UserContext.Provider>
    )
}

export const useUserContext = () => {
    const userContext = useContext(UserContext);

    if (!userContext) {
        throw new Error('useUserContext must be used within UserContextProvider');
    }

    return userContext;
}


