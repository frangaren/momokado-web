import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { SearchResponse } from '@momokado/dictionary/api/search/search-response.dto';
import { SearchMode } from '@momokado/dictionary/models/search-mode';
import { UseQueryOptions, UseQueryResult, useQuery } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the search endpoint.
 */
const SEARCH_URL = ({ query, mode }): string =>
    `${API_URL}/1/dictionary?query=${encodeURIComponent(query)}&mode=${mode}`;

/**
 * Searches kanji and words.
 * @param query The query.
 * @param mode The search mode.
 * @returns An account.
 */
export function useSearchQuery(
    query: string,
    mode = SearchMode.AUTO,
    options?: Omit<UseQueryOptions<SearchResponse, AxiosError>, 'queryKey'>,
): UseQueryResult<SearchResponse, AxiosError> {
    const queryObject = useQuery<SearchResponse, AxiosError>({
        queryKey: ['dictionary', 'search', query, mode],
        queryFn: async ({ queryKey }) => {
            const query = queryKey[2] as string;
            const mode = queryKey[3] as string;
            const response = await axios.get(SEARCH_URL({ query, mode }), { [RETRY_UNAUTHORIZED]: false });
            return response.data;
        },
        ...options,
    });
    return queryObject;
}
