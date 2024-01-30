import { NoResults } from '@momokado/dictionary/components/no-results/no-results';
import { Word } from '@momokado/dictionary/components/word/word';
import { Word as WordModel } from '@momokado/dictionary/models/word';
import { Card } from '@momokado/library/models/card';
import { Flex } from '@radix-ui/themes';

/**
 * A list of words.
 */
export interface WordListProps {
    /**
     * The word value.
     */
    value: WordModel[];

    /**
     * Save button factory.
     */
    saveFactory?: (card: Card) => React.ReactNode;
}

/**
 * A word list.
 */
export function WordList({ value, saveFactory }: WordListProps): React.ReactNode {
    if (value.length === 0) return <NoResults />;
    return (
        <Flex
            direction="column"
            gap="7"
        >
            {value.map(word => (
                <Word
                    key={word.id}
                    value={word}
                    saveFactory={saveFactory}
                />
            ))}
        </Flex>
    );
}
