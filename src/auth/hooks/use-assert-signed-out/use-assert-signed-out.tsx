import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { useNavigate } from 'react-router-dom';

/**
 * Asserts that a user is signed out.
 */
export function useAssertSignedOut(): void {
    const { isSignedIn } = useAuth();
    const navigate = useNavigate();

    if (isSignedIn) {
        navigate('/');
    }
}
