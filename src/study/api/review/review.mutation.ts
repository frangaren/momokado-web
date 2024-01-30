import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { ReviewRequest } from '@momokado/study/api/review/review-request.dto';
import { ReviewResponse } from '@momokado/study/api/review/review-response.dto';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the review endpoint.
 */
const REVIEW_URL = `${API_URL}/1/study/reviews`;

/**
 * The review mutation hook.
 * @param options Options for the mutation hook.
 * @returns A review mutation.
 */
export function useReviewMutation(
    options?: UseMutationOptions<ReviewResponse, AxiosError, ReviewRequest>,
): UseMutationResult<ReviewResponse, AxiosError, ReviewRequest> {
    const mutation = useMutation({
        mutationFn: request =>
            axios.patch(
                REVIEW_URL,
                {
                    ratings: [request],
                },
                { [RETRY_UNAUTHORIZED]: true },
            ),
        ...options,
    });
    return mutation;
}
