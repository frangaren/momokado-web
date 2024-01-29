import { useSignInMutation } from '@momokado/auth/api/sign-in/sign-in.mutation';
import { useAssertSignedOut } from '@momokado/auth/hooks/use-assert-signed-out/use-assert-signed-out';
import { SignInView } from '@momokado/auth/views/sign-in/sign-in.view';
import { useNotify } from '@momokado/common/notifications/use-notify';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * The props for the sign in controller.
 */
export interface SignInControllerProps {}

/**
 * The controller for the sign in page.
 */
export function SignInController(_props: SignInControllerProps): React.ReactNode {
    useAssertSignedOut();

    const { state } = useLocation();
    const navigate = useNavigate();
    const notify = useNotify();
    const { mutate: signIn } = useSignInMutation();
    const doSubmit = React.useCallback(
        request => {
            signIn(request, {
                onSuccess: () => {
                    navigate('/', { replace: true });
                },
                onError: error => {
                    if (error.response?.status === 403) {
                        navigate('/verify', { state: { email: request.email }, replace: true });
                    } else {
                        notify({ type: 'error', text: 'The email or password provided are not correct.' });
                    }
                },
            });
        },
        [signIn, navigate, notify],
    );

    return (
        <SignInView
            onSubmit={doSubmit}
            initialEmail={state?.email ?? ''}
        />
    );
}
