import { KanjiList } from '@momokado/dictionary/components/kanji-list/kanji-list';
import { NoResults } from '@momokado/dictionary/components/no-results/no-results';
import { WordList } from '@momokado/dictionary/components/word-list/word-list';
import { SearchResultToken as SearchResultTokenModel } from '@momokado/dictionary/models/search-result';
import { Card } from '@momokado/library/models/card';
import { Box, Tabs } from '@radix-ui/themes';

/**
 * The search result token props.
 */
export interface SearchResultTokenProps {
    /**
     * The value.
     */
    value: SearchResultTokenModel;

    /**
     * Save button factory.
     */
    saveFactory?: (card: Card) => React.ReactNode;
}

/**
 * The search results for a token.
 */
export function SearchResultToken({ value, saveFactory }: SearchResultTokenProps): React.ReactNode {
    if (value.kanji.length === 0 && value.words.length === 0) {
        return <NoResults />;
    } else {
        return (
            <Tabs.Root defaultValue={value.words.length === 0 && value.kanji.length > 0 ? 'kanji' : 'words'}>
                <Tabs.List>
                    <Tabs.Trigger value="words">Words</Tabs.Trigger>
                    <Tabs.Trigger value="kanji">Kanji</Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="words">
                    <Box
                        px="4"
                        pt="5"
                        pb="2"
                    >
                        <WordList
                            value={value.words}
                            saveFactory={saveFactory}
                        />
                    </Box>
                </Tabs.Content>
                <Tabs.Content value="kanji">
                    <Box
                        px="4"
                        pt="5"
                        pb="2"
                    >
                        <KanjiList
                            value={value.kanji}
                            saveFactory={saveFactory}
                        />
                    </Box>
                </Tabs.Content>
            </Tabs.Root>
        );
    }
}
