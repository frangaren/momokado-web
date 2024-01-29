import { Onboarding } from '@momokado/common/components/onboarding/onboarding';
import { SearchBar } from '@momokado/dictionary/components/search-bar/search-bar';
import { SearchResults } from '@momokado/dictionary/components/search-results/search-results';
import { SearchResults as SearchResultsModel } from '@momokado/dictionary/models/search-result';
import { Flex } from '@radix-ui/themes';
import React from 'react';

/**
 * The search props.
 */
export interface SearchViewProps {
    /**
     * The search query.
     */
    initialQuery?: string;

    /**
     * The search results.
     */
    results?: SearchResultsModel;

    /**
     * Is the user signed in?.
     */
    signedIn?: boolean;

    /**
     * Is the user signed out?.
     */
    signedOut?: boolean;

    /**
     * Search event.
     */
    onSearch?: (query: string) => void;

    /**
     * Sign out event.
     */
    onSignOut?: () => void;
}

/**
 * The search view.
 */
export function SearchView({
    initialQuery = '',
    results,
    signedIn = false,
    signedOut = false,
}: SearchViewProps): React.ReactNode {
    return (
        <Flex
            direction="column"
            gap="5"
            align="stretch"
        >
            <SearchBar
                initialQuery={initialQuery}
                primary={!signedOut}
            />
            {!initialQuery && (
                <Onboarding
                    signedIn={signedIn}
                    signedOut={signedOut}
                />
            )}
            {results && <SearchResults value={results} />}
        </Flex>
    );
}
