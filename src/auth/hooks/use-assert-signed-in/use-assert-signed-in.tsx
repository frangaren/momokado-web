import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { useNavigate } from 'react-router-dom';

/**
 * Asserts that a user is signed in.
 */
export function useAssertSignedIn(): void {
    const { isSignedOut } = useAuth();
    const navigate = useNavigate();

    if (isSignedOut) {
        navigate('/sign-in');
    }
}
