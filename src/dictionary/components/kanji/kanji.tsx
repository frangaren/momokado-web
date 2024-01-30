import '@momokado/dictionary/components/kanji/kanji.css';
import { Kanji as KanjiModel } from '@momokado/dictionary/models/kanji';
import { Card } from '@momokado/library/models/card';
import { CardType } from '@momokado/library/models/card-type';
import { Flex, Heading, Text } from '@radix-ui/themes';
import React from 'react';

/**
 * The props for a kanji.
 */
export interface KanjiProps {
    /**
     * The value.
     */
    value: KanjiModel;

    /**
     * Should hide the kanji?
     */
    hiddenKanji?: boolean;

    /**
     * Save button factory.
     */
    saveFactory?: (card: Card) => React.ReactNode;
}

/**
 * A kanji
 */
export function Kanji({ value, saveFactory, hiddenKanji = false }: KanjiProps): React.ReactNode {
    const saveButton = React.useMemo(
        () => saveFactory?.({ type: CardType.KANJI, content: value }),
        [value, saveFactory],
    );
    return (
        <Flex
            direction="column"
            gap="2"
        >
            <Flex
                direction="row"
                gap="2"
            >
                {!hiddenKanji && (
                    <Flex
                        direction="column"
                        gap="2"
                    >
                        <Heading
                            size="9"
                            weight="light"
                        >
                            {value.kanji}
                        </Heading>
                        {saveButton}
                    </Flex>
                )}
                <Flex
                    direction="column"
                    gap="2"
                >
                    <Flex
                        direction="row"
                        gap="0"
                        justify="between"
                    >
                        <Text weight="bold">（</Text>

                        {value.readings.flatMap((reading, i) => [
                            <Text
                                key={i}
                                color="gray"
                                align="center"
                            >
                                {reading}
                            </Text>,
                            i < value.readings.length - 1 && (
                                <Text
                                    key={'dot' + i}
                                    align="center"
                                    weight="bold"
                                >
                                    ・
                                </Text>
                            ),
                        ])}

                        <Text weight="bold">）</Text>
                    </Flex>

                    <Flex
                        direction="column"
                        m="0"
                        pl="2"
                        gap="0"
                        className="kanji-meaning-list"
                        asChild
                    >
                        <ol>
                            {value.meanings.map((meaning, i) => (
                                <Text
                                    key={i}
                                    asChild
                                >
                                    <li className="kanji-meaning-list__item">{meaning}</li>
                                </Text>
                            ))}
                        </ol>
                    </Flex>
                </Flex>
            </Flex>
        </Flex>
    );
}
