import { ChangePasswordRequest } from '@momokado/auth/api/change-password/change-password-request.dto';
import { ChangePasswordResponse } from '@momokado/auth/api/change-password/change-password-response.dto';
import { retrieveAccount } from '@momokado/auth/api/retrieve-account/retrieve-account.query';
import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the change password endpoint.
 */
const CHANGE_PASSWORD_URL = ({ id }): string => `${API_URL}/1/auth/accounts/${id}`;

/**
 * The change password mutation hook.
 * @param options Options for the change password hook.
 * @return A change password mutation.
 */
export function useChangePasswordMutation(
    options?: UseMutationOptions<ChangePasswordResponse, AxiosError, ChangePasswordRequest>,
): UseMutationResult<ChangePasswordResponse, AxiosError, ChangePasswordRequest> {
    const mutation = useMutation({
        mutationFn: async request => {
            const account = await retrieveAccount(request.id);
            const response = await axios.patch(
                CHANGE_PASSWORD_URL({ id: request.id }),
                {
                    credentials: {
                        email: account.email,
                        password: request.password,
                    },
                    password: request.newPassword,
                },
                { [RETRY_UNAUTHORIZED]: false },
            );
            return response.data;
        },
        ...options,
    });
    return mutation;
}
