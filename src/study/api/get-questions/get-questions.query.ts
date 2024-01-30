import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { GetQuestionsResponse } from '@momokado/study/api/get-questions/get-questions-response.dto';
import { UseQueryOptions, UseQueryResult, useQuery } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the get questions method.
 */
const GET_QUESTIONS_URL = ({ id }): string => `${API_URL}/1/study/reviews/decks/${id}/questions`;

/**
 * Get questions by deck id.
 * @param id The id of the deck.
 * @param options The options of the query.
 * @returns A list of questions.
 */
export function useGetQuestionsQuery(
    id: number,
    options?: Omit<UseQueryOptions<GetQuestionsResponse, AxiosError>, 'queryKey'>,
): UseQueryResult<GetQuestionsResponse, AxiosError> {
    const query = useQuery<GetQuestionsResponse, AxiosError>({
        queryKey: ['study', 'reviews', 'decks', id, 'questions'],
        queryFn: ({ queryKey }) => {
            const id = queryKey[3] as number;
            return getQuestions(id);
        },
        ...options,
    });
    return query;
}

/**
 * Get questions by deck by id.
 * @param id The id of the deck.
 * @returns A deck.
 */
export async function getQuestions(id: number): Promise<GetQuestionsResponse> {
    const response = await axios.get(GET_QUESTIONS_URL({ id }), { [RETRY_UNAUTHORIZED]: true });
    return response.data;
}
