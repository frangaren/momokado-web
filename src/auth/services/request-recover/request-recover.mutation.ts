import { RequestRecoverRequest } from '@momokado/auth/services/request-recover/request-recover-request.dto';
import { RequestRecoverResponse } from '@momokado/auth/services/request-recover/request-recover-response.dto';
import { API_URL } from '@momokado/common/api';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the request recover endpoint.
 */
const REQUEST_RECOVER_URL = `${API_URL}/1/auth/recover-requests`;

/**
 * The request recover mutation hook.
 * @param options Options for the mutation hook.
 * @return A request recover mutation.
 */
export function useRequestRecoverMutation(
    options?: UseMutationOptions<RequestRecoverResponse, AxiosError, RequestRecoverRequest>,
): UseMutationResult<RequestRecoverResponse, AxiosError, RequestRecoverRequest> {
    const mutation = useMutation({
        mutationFn: request => axios.post(REQUEST_RECOVER_URL, request).then(response => response.data),
        ...options,
    });
    return mutation;
}
