import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";

function AuthSessionWatcher () {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data: expiresAt } = useQuery({
        queryKey: ['sessionExpiresAt'],
        queryFn: async () => null,
        enabled: false
    });

    useEffect(() => {
        if (!expiresAt) return;

        const remainingTime = new Date(expiresAt).getTime() - Date.now();

        const timeout = setTimeout(() => {
            queryClient.setQueryData(["user"], null);
            queryClient.setQueryData(['sessionExpiresAt'], null);

            navigate("/", { replace: true });
        }, Math.max(remainingTime, 0));

        return () => clearTimeout(timeout);

    }, [expiresAt, navigate, queryClient]);
    

    return <Outlet />
}

export default AuthSessionWatcher;