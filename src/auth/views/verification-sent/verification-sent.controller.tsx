import { useAccount } from '@momokado/auth/hooks/use-account/use-account';
import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { VerificationSentView } from '@momokado/auth/views/verification-sent/verification-sent.view';
import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

/**
 * The props for the verification sent controller.
 */
export interface VerificationSentControllerProps {}

/**
 * The verification sent controller.
 */
export function VerificationSentController(_props: VerificationSentControllerProps): React.ReactNode {
    const { isSignedIn, isSignedOut } = useAuth();
    const account = useAccount();

    const { state } = useLocation();

    if (account?.verified) {
        if (isSignedIn) return <Navigate to="/" />;
        if (isSignedOut) {
            return (
                <Navigate
                    to="/sign-in"
                    state={{ email: state?.email }}
                />
            );
        }
    }

    return <VerificationSentView email={state?.email} />;
}
