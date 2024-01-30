import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { ListDecksResponse } from '@momokado/library/api/list-decks/list-decks-response.dto';
import { UseQueryOptions, UseQueryResult, useQuery } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the list decks method.
 */
const LIST_DECKS_URL = `${API_URL}/1/library/decks`;

/**
 * List the decks.
 * @param options The options of the query.
 * @returns A list of decks.
 */
export function useListDecks(
    options?: Omit<UseQueryOptions<ListDecksResponse, AxiosError>, 'queryKey'>,
): UseQueryResult<ListDecksResponse, AxiosError> {
    const query = useQuery<ListDecksResponse, AxiosError>({
        queryKey: ['library', 'decks'],
        queryFn: () => listDecks(),
        ...options,
    });
    return query;
}

/**
 * List all decks of a user.
 * @returns The list of decks.
 */
export async function listDecks(): Promise<ListDecksResponse> {
    const response = await axios.get(LIST_DECKS_URL, { [RETRY_UNAUTHORIZED]: true });
    return response.data;
}
