import { SignUpVerificationSentView } from '@momokado/auth/views/sign-up-verification-sent/sign-up-verification-sent.view';
import React from 'react';
import { useLocation } from 'react-router-dom';

/**
 * The props for the sign up verification sent controller.
 */
export interface SignUpVerificationSentControllerProps {}

/**
 * The sign up verification sent controller.
 */
export function SignUpVerificationSentController(_props: SignUpVerificationSentControllerProps): React.ReactNode {
    const { state } = useLocation();
    return <SignUpVerificationSentView email={state?.email} />;
}
