import { RETRY_UNAUTHORIZED } from '@momokado/auth/hooks/use-auth/axios-options';
import { API_URL } from '@momokado/common/api';
import { DeleteDeckRequest } from '@momokado/library/api/delete-deck/delete-deck-request.dto';
import { DeleteDeckResponse } from '@momokado/library/api/delete-deck/delete-deck-response.dto';
import { UseMutationOptions, UseMutationResult, useMutation } from '@tanstack/react-query';
import axios, { AxiosError } from 'axios';

/**
 * The URL of the delete deck endpoint.
 */
const DELETE_DECK_URL = ({ id }): string => `${API_URL}/1/library/decks/${id}`;

/**
 * The delete deck mutation hook.
 * @param options Options for the delete deck hook.
 * @returns A delete deck mutation.
 */
export function useDeleteDeckMutation(
    options?: UseMutationOptions<DeleteDeckResponse, AxiosError, DeleteDeckRequest>,
): UseMutationResult<DeleteDeckResponse, AxiosError, DeleteDeckRequest> {
    const mutation = useMutation({
        mutationFn: request => axios.delete(DELETE_DECK_URL({ id: request.id }), { [RETRY_UNAUTHORIZED]: true }),
        ...options,
    });
    return mutation;
}
