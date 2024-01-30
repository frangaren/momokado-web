import { useAuth } from '@momokado/auth/hooks/use-auth/use-auth';
import { useSearchQuery } from '@momokado/dictionary/api/search/search.query';
import { SearchMode } from '@momokado/dictionary/models/search-mode';
import { SearchView } from '@momokado/dictionary/views/search/search.view';
import { Card } from '@momokado/library/models/card';
import React from 'react';
import { useLocation } from 'react-router-dom';

/**
 * The parameters for the search controller.
 */
export interface SearchControllerProps {
    /**
     * Save button factory.
     */
    saveFactory?: (card: Card) => React.ReactNode;
}

/**
 * The search view.
 */
export function SearchController({ saveFactory }: SearchControllerProps): React.ReactNode {
    const { isSignedIn, isSignedOut } = useAuth();

    const { search: queryParams } = useLocation();
    const { query, mode } = React.useMemo(() => {
        const params = new URLSearchParams(queryParams);
        const rawQuery = params.get('q');
        const query = rawQuery ? decodeURIComponent(rawQuery) : undefined;
        const mode = (params.get('mode') ?? undefined) as SearchMode | undefined;
        return { query, mode };
    }, [queryParams]);
    const { data: searchResults } = useSearchQuery(query!, mode, { enabled: !!query });

    return (
        <SearchView
            initialQuery={query}
            results={searchResults}
            signedIn={isSignedIn}
            signedOut={isSignedOut}
            saveFactory={saveFactory}
        />
    );
}
