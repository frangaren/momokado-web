import { RecoverRequest } from '@momokado/auth/api/recover/recover-request.dto';
import { RecoverResponse } from '@momokado/auth/api/recover/recover-response.dto';
import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the recover endpoint.
 */
const RECOVER_URL = `${API_URL}/1/auth/recover-requests`;

/**
 * The request recover mutation hook.
 * @param options Options for the mutation hook.
 * @return A request recover mutation.
 */
export function useRecoverMutation(
    options?: UseMutationOptions<RecoverResponse, AxiosError, RecoverRequest>,
): UseMutationResult<RecoverResponse, AxiosError, RecoverRequest> {
    const mutation = useMutation({
        mutationFn: request =>
            axios
                .put(
                    RECOVER_URL,
                    { password: request.password },
                    { headers: { Authorization: `Bearer ${request.token}` }, [RETRY_UNAUTHORIZED]: false },
                )
                .then(response => response.data),
        ...options,
    });
    return mutation;
}
