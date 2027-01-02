
import { 
    createContext, 
    useContext, 
    useState, 
    type SetStateAction 
} from 'react';
import { useMutation, type UseMutateFunction } from '@tanstack/react-query';

import type { UserType } from '../types/user.type';
import { useGetUser, useLogout } from '../hooks/user.hooks';

import { logout } from '../api/user.api';
import { useQueryClient } from '@tanstack/react-query';

type UserContextType = {
    user: UserType | null | undefined,
    handleLogout: UseMutateFunction,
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

    const { mutate: handleLogout } = useLogout();

    return (
        <UserContext.Provider value={{ 
            user: user,
            handleLogout,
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


