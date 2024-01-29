import { refresh } from '@momokado/auth/api/refresh/refresh.mutation';
import { AuthContext } from '@momokado/auth/hooks/use-auth/auth.context';
import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import axios, { AxiosError } from 'axios';
import React from 'react';

/**
 * The auth refresh interval.
 */
const AUTH_REFRESH_INTERVAL = 60 * 1000;

/**
 * The props for the auth provider.
 */
interface AuthProviderProps {
    /**
     * The children.
     */
    children?: React.ReactNode | undefined;
}

/**
 * Request retried symbol.
 */
const REQUEST_RETRIED = 'momokado_request_retried';

/**
 * The auth context provider.
 */
export function AuthProvider({ children }: AuthProviderProps): React.ReactNode {
    const [isLoading, setIsLoading] = React.useState(true);
    const [isSignedIn, setIsSignedIn] = React.useState(false);
    const [isSignedOut, setIsSignedOut] = React.useState(false);
    const [accountId, setAccountId] = React.useState<number | undefined>(undefined);

    const doRefresh = React.useCallback(async () => {
        try {
            const response = await refresh();
            setAccountId(response.accountId);
            setIsSignedIn(true);
            setIsSignedOut(false);
        } catch {
            setIsSignedOut(true);
            setIsSignedIn(false);
            setAccountId(undefined);
        } finally {
            setIsLoading(false);
        }
    }, []);

    React.useEffect(() => {
        void doRefresh();
        const interceptorId = axios.interceptors.response.use(undefined, async (error: AxiosError) => {
            const request = error.config!;
            if (error.response?.status === 401 && !request[REQUEST_RETRIED] && request[RETRY_UNAUTHORIZED]) {
                request[REQUEST_RETRIED] = true;
                await doRefresh();
                return axios(request);
            }
            throw error;
        });
        const refreshInterval = window.setInterval(() => {
            void doRefresh();
        }, AUTH_REFRESH_INTERVAL);
        () => {
            axios.interceptors.response.eject(interceptorId);
            window.clearInterval(refreshInterval);
        };
    }, [doRefresh]);

    const value = React.useMemo(
        () => ({ isLoading, isSignedIn, isSignedOut, accountId, refreshAuth: doRefresh }),
        [isLoading, isSignedIn, isSignedOut, accountId, doRefresh],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
