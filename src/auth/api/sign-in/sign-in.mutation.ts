import { SignInRequest } from '@momokado/auth/api/sign-in/sign-in-request.dto';
import { SignInResponse } from '@momokado/auth/api/sign-in/sign-in-response.dto';
import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { API_URL } from '@momokado/common/api';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the sign in endpoint.
 */
const SIGN_IN_URL = `${API_URL}/1/auth/sessions`;

/**
 * The sign in mutation hook.
 * @param options Options for the mutation hook.
 * @return A sign in mutation.
 */
export function useSignInMutation(
    options?: UseMutationOptions<SignInResponse, AxiosError, SignInRequest>,
): UseMutationResult<SignInResponse, AxiosError, SignInRequest> {
    const { refreshAuth } = useAuth();
    const mutation = useMutation({
        mutationFn: request =>
            axios
                .post(
                    SIGN_IN_URL,
                    {
                        credentials: {
                            email: request.email,
                            password: request.password,
                        },
                    },
                    { [RETRY_UNAUTHORIZED]: false },
                )
                .then(response => response.data),
        ...options,
        onSettled: () => refreshAuth(),
    });
    return mutation;
}
