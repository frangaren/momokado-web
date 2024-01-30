import '@momokado/dictionary/components/word/word.css';
import { Word as WordModel } from '@momokado/dictionary/models/word';
import { Card } from '@momokado/library/models/card';
import { CardType } from '@momokado/library/models/card-type';
import { Flex, Heading, Text } from '@radix-ui/themes';
import React from 'react';

/**
 * The props for a word.
 */
export interface WordProps {
    /**
     * The value.
     */
    value: WordModel;

    /**
     * Should hide the word?
     */
    hiddenWord?: boolean;

    /**
     * Save button factory.
     */
    saveFactory?: (card: Card) => React.ReactNode;
}

/**
 * A word
 */
export function Word({ value, saveFactory, hiddenWord = false }: WordProps): React.ReactNode {
    const saveButton = React.useMemo(
        () => saveFactory?.({ type: CardType.WORD, content: value }),
        [value, saveFactory],
    );
    return (
        <Flex
            direction="column"
            gap="2"
        >
            {!hiddenWord && (
                <Flex
                    direction="row"
                    align="baseline"
                    gap="3"
                >
                    <Heading
                        size="7"
                        weight="light"
                    >
                        <ruby>
                            {value.word}
                            <rt>{value.reading}</rt>
                        </ruby>
                    </Heading>
                    {saveButton}
                </Flex>
            )}
            <Flex
                direction="column"
                m="0"
                pl="2"
                gap="0"
                className="word-meaning-list"
                asChild
            >
                <ol>
                    {value.meanings.map((meaning, i) => (
                        <Text
                            key={i}
                            asChild
                        >
                            <li className="word-meaning-list__item">{meaning}</li>
                        </Text>
                    ))}
                </ol>
            </Flex>
        </Flex>
    );
}
