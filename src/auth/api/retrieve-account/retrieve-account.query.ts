import { RetrieveAccountResponse } from '@momokado/auth/api/retrieve-account/retrieve-account-response.dto';
import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { UseQueryOptions, UseQueryResult, useQuery } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the retrieve account method.
 */
const RETRIEVE_ACCOUNT_URL = ({ id }): string => `${API_URL}/1/auth/accounts/${id}`;

/**
 * Retrieve an account by id.
 * @param id The id of the account.
 * @param options The options of the query.
 * @returns An account.
 */
export function useRetrieveAccountQuery(
    id: number,
    options?: Omit<UseQueryOptions<RetrieveAccountResponse, AxiosError>, 'queryKey'>,
): UseQueryResult<RetrieveAccountResponse, AxiosError> {
    const query = useQuery<RetrieveAccountResponse, AxiosError>({
        queryKey: ['auth', 'accounts', id],
        queryFn: ({ queryKey }) => {
            const id = queryKey[2] as number;
            return retrieveAccount(id);
        },
        ...options,
    });
    return query;
}

/**
 * Retrieves an account by id.
 * @param id The id of the account.
 * @returns An account.
 */
export async function retrieveAccount(id: number): Promise<RetrieveAccountResponse> {
    const response = await axios.get(RETRIEVE_ACCOUNT_URL({ id }), { [RETRY_UNAUTHORIZED]: true });
    return response.data;
}
