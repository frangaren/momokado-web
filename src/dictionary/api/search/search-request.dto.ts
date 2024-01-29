import { SearchMode } from '@momokado/dictionary/models/search-mode';

/**
 * A search request.
 */
export interface SearchRequest {
    /**
     * The search query.
     */
    query: string;

    /**
     * The search mode.
     */
    mode: SearchMode;
}
