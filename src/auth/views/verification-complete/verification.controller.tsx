import { useVerifyMutation } from '@momokado/auth/api/verify/verify-mutation';
import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { VerificationFailureView } from '@momokado/auth/views/verification-complete/verification-failure.view';
import { VerificationSuccessSignedInView } from '@momokado/auth/views/verification-complete/verification-success-signed-in.view';
import { VerificationSuccessSignedOutView } from '@momokado/auth/views/verification-complete/verification-success-signed-out.view';
import { jwtDecode } from 'jwt-decode';
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * The props for the verification controller.
 */
export interface VerificationControllerProps {}

/**
 * The verification controller.
 */
export function VerificationController(_props: VerificationControllerProps): React.ReactNode {
    const { isSignedIn, isSignedOut } = useAuth();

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

    if (isSuccess) {
        if (isSignedIn) return <VerificationSuccessSignedInView />;
        if (isSignedOut) return <VerificationSuccessSignedOutView email={email} />;
    }
    if (isError) return <VerificationFailureView />;
    return undefined;
}
