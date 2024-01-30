import { useHoverScroll } from '@momokado/common/hooks/use-hover-scroll/use-hover-scroll';
import { NoResults } from '@momokado/dictionary/components/no-results/no-results';
import { SearchResultToken } from '@momokado/dictionary/components/search-results-token/search-results-token';
import { SearchResults as SearchResultsModel } from '@momokado/dictionary/models/search-result';
import { Card } from '@momokado/library/models/card';
import { Box, Tabs } from '@radix-ui/themes';

/**
 * The search results props.
 */
export interface SearchResultsProps {
    /**
     * The value.
     */
    value: SearchResultsModel;

    /**
     * Save button factory.
     */
    saveFactory?: (card: Card) => React.ReactNode;
}

/**
 * The search results.
 */
export function SearchResults({ value, saveFactory }: SearchResultsProps): React.ReactNode {
    const scrollRef = useHoverScroll<HTMLDivElement>();
    if (value.parts.length === 0 || value.parts.every(part => part.words.length === 0 && part.kanji.length === 0)) {
        return <NoResults />;
    } else if (value.parts.length === 1) {
        return (
            <SearchResultToken
                value={value.parts[0]!}
                saveFactory={saveFactory}
            />
        );
    } else {
        return (
            <Tabs.Root defaultValue="0">
                <Tabs.List ref={scrollRef}>
                    {value.parts.map((part, i) => (
                        <Tabs.Trigger
                            key={i}
                            value={i.toString()}
                        >
                            {part.token}
                        </Tabs.Trigger>
                    ))}
                </Tabs.List>
                <Box
                    px="4"
                    pt="5"
                    pb="2"
                >
                    {value.parts.map((part, i) => (
                        <Tabs.Content
                            key={i}
                            value={i.toString()}
                        >
                            <SearchResultToken
                                value={part}
                                saveFactory={saveFactory}
                            />
                        </Tabs.Content>
                    ))}
                </Box>
            </Tabs.Root>
        );
    }
}
