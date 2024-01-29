import { KanjiList } from '@momokado/dictionary/components/kanji-list/kanji-list';
import { NoResults } from '@momokado/dictionary/components/no-results/no-results';
import { WordList } from '@momokado/dictionary/components/word-list/word-list';
import { SearchResultToken as SearchResultTokenModel } from '@momokado/dictionary/models/search-result';
import { Flex, Grid, Heading } from '@radix-ui/themes';

/**
 * The search result token props.
 */
export interface SearchResultTokenProps {
    /**
     * The value.
     */
    value: SearchResultTokenModel;
}

export function SearchResultToken({ value }: SearchResultTokenProps): React.ReactNode {
    if (value.kanji.length === 0 && value.words.length === 0) {
        return <NoResults />;
    } else {
        return (
            <Grid
                columns="2"
                gap="5"
            >
                <Flex
                    direction="column"
                    gap="5"
                >
                    <Heading>Words</Heading>
                    <WordList value={value.words} />
                </Flex>
                <Flex
                    direction="column"
                    gap="5"
                >
                    <Heading>Kanji</Heading>
                    <KanjiList value={value.kanji} />
                </Flex>
            </Grid>
        );
    }
}
