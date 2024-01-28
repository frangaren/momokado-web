import { Auth } from '@momokado/auth/hooks/use-auth/auth';
import React from 'react';

/**
 * The authentication context.
 */
export const AuthContext: React.Context<Auth> = React.createContext({
    isLoading: true,
    isSignedIn: false,
    isSignedOut: false,
    accountId: undefined,
    refreshAuth: () => Promise.resolve(),
} as Auth);
