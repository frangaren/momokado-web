import { ChangeEmailRequest } from '@momokado/auth/api/change-email/change-email-request.dto';
import { ChangeEmailResponse } from '@momokado/auth/api/change-email/change-email-response.dto';
import { retrieveAccount } from '@momokado/auth/api/retrieve-account/retrieve-account.query';
import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the change email endpoint.
 */
const CHANGE_EMAIL_URL = ({ id }): string => `${API_URL}/1/auth/accounts/${id}`;

/**
 * The change email mutation hook.
 * @param options Options for the change email hook.
 * @return A change email mutation.
 */
export function useChangeEmailMutation(
    options?: UseMutationOptions<ChangeEmailResponse, AxiosError, ChangeEmailRequest>,
): UseMutationResult<ChangeEmailResponse, AxiosError, ChangeEmailRequest> {
    const mutation = useMutation({
        mutationFn: async request => {
            const account = await retrieveAccount(request.id);
            const response = await axios.patch(
                CHANGE_EMAIL_URL({ id: request.id }),
                {
                    credentials: {
                        email: account.email,
                        password: request.password,
                    },
                    email: request.newEmail,
                },
                { [RETRY_UNAUTHORIZED]: false },
            );
            return response.data;
        },
        ...options,
    });
    return mutation;
}
