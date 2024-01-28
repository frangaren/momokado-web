import { SignOutRequest } from '@momokado/auth/api/sign-out/sign-out-request.dto';
import { SignOutResponse } from '@momokado/auth/api/sign-out/sign-out-response.dto';
import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { API_URL } from '@momokado/common/api';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the sign out endpoint.
 */
const SIGN_OUT_URL = `${API_URL}/1/auth/sessions`;

/**
 * The sign out mutation hook.
 * @param options Options for the mutation hook.
 * @return A sign out mutation.
 */
export function useSignOutMutation(
    options?: UseMutationOptions<SignOutResponse, AxiosError, SignOutRequest>,
): UseMutationResult<SignOutResponse, AxiosError, SignOutRequest> {
    const { refreshAuth } = useAuth();
    const mutation = useMutation({
        mutationFn: () => axios.delete(SIGN_OUT_URL, { [RETRY_UNAUTHORIZED]: false }).then(response => response.data),
        ...options,
        onSettled: () => refreshAuth(),
    });
    return mutation;
}
