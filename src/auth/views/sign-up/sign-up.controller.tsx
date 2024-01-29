import { SignUpRequest } from '@momokado/auth/api/sign-up/sign-up-request.dto';
import { SignUpResponse } from '@momokado/auth/api/sign-up/sign-up-response.dto';
import { useSignUpMutation } from '@momokado/auth/api/sign-up/sign-up.mutation';
import { useAssertSignedOut } from '@momokado/auth/hooks/use-assert-signed-out/use-assert-signed-out';
import { SignUpView } from '@momokado/auth/views/sign-up/sign-up.view';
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
    useAssertSignedOut();

    const navigate = useNavigate();
    const { mutate: signUp } = useSignUpMutation();
    const doSubmit = React.useCallback(
        request => {
            signUp(request, {
                onSuccess: (response: SignUpResponse, request: SignUpRequest) => {
                    navigate(`/verify`, { state: { id: response.id, email: request.email }, replace: true });
                },
            });
        },
        [signUp, navigate],
    );

    return <SignUpView onSubmit={doSubmit} />;
}
