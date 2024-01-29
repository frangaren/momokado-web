import { useAccount } from '@momokado/auth/hooks/use-account/use-account';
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
    const account = useAccount();

    const { state } = useLocation();

    if (account?.isVerified) return <Navigate to="/" />;

    return <VerificationSentView email={state?.email} />;
}
