import { useHoverScroll } from '@momokado/common/hooks/use-hover-scroll/use-hover-scroll';
import { SearchResults as SearchResultsModel } from '@momokado/dictionary/models/search-result';
import { NoResults } from '@momokado/dictionary/components/no-results/no-results';
import { SearchResultToken } from '@momokado/dictionary/components/search-results-token/search-results-token';
import { Box, Tabs } from '@radix-ui/themes';

/**
 * The search results props.
 */
export interface SearchResultsProps {
    /**
     * The value.
     */
    value: SearchResultsModel;
}

/**
 * The search results.
 */
export function SearchResults({ value }: SearchResultsProps): React.ReactNode {
    const scrollRef = useHoverScroll<HTMLDivElement>();
    if (value.parts.length === 0 || value.parts.every(part => part.words.length === 0 && part.kanji.length === 0)) {
        return <NoResults />;
    } else if (value.parts.length === 1) {
        return <SearchResultToken value={value.parts[0]!} />;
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
                            <SearchResultToken value={part} />
                        </Tabs.Content>
                    ))}
                </Box>
            </Tabs.Root>
        );
    }
}
