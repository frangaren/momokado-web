import { SignUpVerificationView } from '@momokado/auth/sign-up-verification/sign-up-verification.view';
import React from 'react';
import { useLocation } from 'react-router-dom';

/**
 * The props for the sign up verification controller.
 */
export interface SignUpVerificationControllerProps {}

/**
 * The sign up verification controller.
 */
export function SignUpVerificationController(_props: SignUpVerificationControllerProps): React.ReactNode {
    const { state } = useLocation();
    return <SignUpVerificationView email={state?.email} />;
}
