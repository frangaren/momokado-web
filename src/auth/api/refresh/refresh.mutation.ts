import { RefreshRequest } from '@momokado/auth/api/refresh/refresh-request.dto';
import { RefreshResponse } from '@momokado/auth/api/refresh/refresh-response.dto';
import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the refresh endpoint.
 */
const REFRESH_URL = `${API_URL}/1/auth/sessions`;

/**
 * The refresh mutation hook.
 * @param options Options for the mutation hook.
 * @return A refresh mutation.
 */
export function useRefreshMutation(
    options?: UseMutationOptions<RefreshResponse, AxiosError, RefreshRequest>,
): UseMutationResult<RefreshResponse, AxiosError, RefreshRequest> {
    const mutation = useMutation({
        mutationFn: refresh,
        ...options,
    });
    return mutation;
}

/**
 * Refreshes the access token.
 * @returns A refresh response.
 */
export async function refresh(): Promise<RefreshResponse> {
    const response = await axios.put(REFRESH_URL, {}, { withCredentials: true, [RETRY_UNAUTHORIZED]: false });
    return response.data;
}
