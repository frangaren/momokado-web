import { Auth } from '@momokado/auth/hooks/use-auth/auth';
import { AuthContext } from '@momokado/auth/hooks/use-auth/auth.context';
import { useContext } from 'react';

/**
 * A hook to get the auth information.
 * @returns The auth information.
 */
export function useAuth(): Auth {
    const auth = useContext(AuthContext);
    return auth;
}
