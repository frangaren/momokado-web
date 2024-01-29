import { NoResults } from '@momokado/dictionary/components/no-results/no-results';
import { Word } from '@momokado/dictionary/components/word/word';
import { Word as WordModel } from '@momokado/dictionary/models/word';
import { Flex } from '@radix-ui/themes';

/**
 * A list of words.
 */
export interface WordListProps {
    /**
     * The word value.
     */
    value: WordModel[];
}

/**
 * A word list.
 */
export function WordList({ value }: WordListProps): React.ReactNode {
    if (value.length === 0) return <NoResults />;
    return (
        <Flex
            direction="column"
            gap="5"
        >
            {value.map(word => (
                <Word
                    key={word.id}
                    value={word}
                />
            ))}
        </Flex>
    );
}
