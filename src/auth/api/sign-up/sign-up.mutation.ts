import { SignUpRequest } from '@momokado/auth/api/sign-up/sign-up-request.dto';
import { SignUpResponse } from '@momokado/auth/api/sign-up/sign-up-response.dto';
import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the sign up endpoint.
 */
const SIGN_UP_URL = `${API_URL}/1/auth/accounts`;

/**
 * The sign up mutation hook.
 * @param options Options for the mutation hook.
 * @return A sign up mutation.
 */
export function useSignUpMutation(
    options?: UseMutationOptions<SignUpResponse, AxiosError, SignUpRequest>,
): UseMutationResult<SignUpResponse, AxiosError, SignUpRequest> {
    const mutation = useMutation({
        mutationFn: (request: SignUpRequest) =>
            axios.post(SIGN_UP_URL, request, { [RETRY_UNAUTHORIZED]: false }).then(response => response.data),
        ...options,
    });
    return mutation;
}
