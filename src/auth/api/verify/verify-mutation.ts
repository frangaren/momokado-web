import { VerifyRequest } from '@momokado/auth/services/verify/verify-request.dto';
import { VerifyResponse } from '@momokado/auth/services/verify/verify-response.dto';
import { API_URL } from '@momokado/common/api';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the verify endpoint.
 */
const VERIFY_URL = `${API_URL}/1/auth/accounts/verifications`;

/**
 * The verify mutation hook.
 * @param options Options for the mutation hook.
 * @return A verify mutation.
 */
export function useVerifyMutation(
    options?: UseMutationOptions<VerifyResponse, AxiosError, VerifyRequest>,
): UseMutationResult<VerifyResponse, AxiosError, VerifyRequest> {
    const mutation = useMutation({
        mutationFn: request =>
            axios
                .post(VERIFY_URL, undefined, {
                    headers: { Authorization: `Bearer ${request.token}` },
                })
                .then(response => response.data),
        ...options,
    });
    return mutation;
}
