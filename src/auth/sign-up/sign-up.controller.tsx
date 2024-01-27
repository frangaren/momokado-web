import { SignUpRequest } from '@momokado/auth/sign-up/sign-up-request.dto';
import { SignUpResponse } from '@momokado/auth/sign-up/sign-up-response.dto';
import { useSignUpMutation } from '@momokado/auth/sign-up/sign-up.mutation';
import { SignUpView } from '@momokado/auth/sign-up/sign-up.view';
import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * The props for the sign up controller.
 */
export interface SignUpControllerProps {}

/**
 * The sign up controller.
 */
export function SignUpController(_props: SignUpControllerProps): React.ReactNode {
    const navigate = useNavigate();
    const signUpMutation = useSignUpMutation();
    const doSubmit = React.useCallback(
        request => {
            signUpMutation.mutate(request, {
                onSuccess: (response: SignUpResponse, request: SignUpRequest) => {
                    navigate(`/sign-up/1`, { state: { id: response.id, email: request.email }, replace: true });
                },
            });
        },
        [signUpMutation, navigate],
    );

    return <SignUpView onSubmit={doSubmit} />;
}
