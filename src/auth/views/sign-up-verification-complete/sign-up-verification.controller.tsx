import { useVerifyMutation } from '@momokado/auth/services/verify/verify-mutation';
import { SignUpVerificationFailureView } from '@momokado/auth/views/sign-up-verification-complete/sign-up-verification-failure.view';
import { SignUpVerificationSuccessView } from '@momokado/auth/views/sign-up-verification-complete/sign-up-verification-success.view';
import { jwtDecode } from 'jwt-decode';
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * The props for the sign up verification controller.
 */
export interface SignUpVerificationControllerProps {}

/**
 * The sign up verification controller.
 */
export function SignUpVerificationController(_props: SignUpVerificationControllerProps): React.ReactNode {
    const { search } = useLocation();
    const verificationToken = React.useMemo(() => {
        const params = new URLSearchParams(search);
        const verificationToken = params.get('verification_token');
        return verificationToken;
    }, [search]);
    const email = React.useMemo(() => {
        const payload = jwtDecode(verificationToken!);
        const email = (payload as any)?.email;
        return email;
    }, [verificationToken]);

    const { mutate: verify, isError, isSuccess } = useVerifyMutation();
    useEffect(() => {
        verify({ token: verificationToken! });
    }, [verify, verificationToken]);

    if (isSuccess) return <SignUpVerificationSuccessView email={email} />;
    if (isError) return <SignUpVerificationFailureView />;
    return undefined;
}
