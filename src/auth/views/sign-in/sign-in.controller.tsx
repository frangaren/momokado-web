import { useSignInMutation } from '@momokado/auth/services/sign-in/sign-in.mutation';
import { SignInView } from '@momokado/auth/views/sign-in/sign-in.view';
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
    const { state } = useLocation();
    const navigate = useNavigate();
    const { mutate: signIn, isError } = useSignInMutation();
    const doSubmit = React.useCallback(
        request => {
            signIn(request, {
                onSuccess: () => {
                    navigate('/', { replace: true });
                },
                onError: error => {
                    if (error.response?.status === 403) {
                        navigate('/sign-up/1', { state: { email: request.email }, replace: true });
                    }
                },
            });
        },
        [signIn, navigate],
    );
    return (
        <SignInView
            onSubmit={doSubmit}
            isError={isError}
            initialEmail={state?.email ?? ''}
        />
    );
}
