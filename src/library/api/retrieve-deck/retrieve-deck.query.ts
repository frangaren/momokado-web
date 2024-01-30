import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { RetrieveDeckResponse } from '@momokado/library/api/retrieve-deck/retrieve-deck-response.dto';
import { UseQueryOptions, UseQueryResult, useQuery } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the retrieve deck method.
 */
const RETRIEVE_DECK_URL = ({ id }): string => `${API_URL}/1/library/decks/${id}`;

/**
 * Retrieve a deck by id.
 * @param id The id of the deck.
 * @param options The options of the query.
 * @returns A deck.
 */
export function useRetrieveDeckQuery(
    id: number,
    options?: Omit<UseQueryOptions<RetrieveDeckResponse, AxiosError>, 'queryKey'>,
): UseQueryResult<RetrieveDeckResponse, AxiosError> {
    const query = useQuery<RetrieveDeckResponse, AxiosError>({
        queryKey: ['library', 'decks', id],
        queryFn: ({ queryKey }) => {
            const id = queryKey[2] as number;
            return retrieveDeck(id);
        },
        ...options,
    });
    return query;
}

/**
 * Retrieves a deck by id.
 * @param id The id of the deck.
 * @returns A deck.
 */
export async function retrieveDeck(id: number): Promise<RetrieveDeckResponse> {
    const response = await axios.get(RETRIEVE_DECK_URL({ id }), { [RETRY_UNAUTHORIZED]: true });
    return response.data;
}
