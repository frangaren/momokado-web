import '@momokado/dictionary/components/word/word.css';
import { Word as WordModel } from '@momokado/dictionary/models/word';
import { Flex, Heading, Text } from '@radix-ui/themes';

/**
 * The props for a word.
 */
export interface WordProps {
    /**
     * The value.
     */
    value: WordModel;
}

/**
 * A word
 */
export function Word({ value }: WordProps): React.ReactNode {
    return (
        <Flex
            direction="column"
            gap="2"
        >
            <Heading size="5">
                <ruby>
                    {value.word}
                    <rt>{value.reading}</rt>
                </ruby>
            </Heading>
            <Flex
                direction="column"
                m="0"
                pl="2"
                gap="2"
                className="word-meaning-list"
                asChild
            >
                <ol>
                    {value.meanings.map((meaning, i) => (
                        <Text asChild>
                            <li
                                key={i}
                                className="word-meaning-list__item"
                            >
                                {meaning}
                            </li>
                        </Text>
                    ))}
                </ol>
            </Flex>
        </Flex>
    );
}
