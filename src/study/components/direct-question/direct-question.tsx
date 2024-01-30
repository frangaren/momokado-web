import { Bar } from '@momokado/common/components/bar/bar';
import { shuffle } from '@momokado/common/util/shuffle';
import { Kanji } from '@momokado/dictionary/components/kanji/kanji';
import { Word } from '@momokado/dictionary/components/word/word';
import { Kanji as KanjiModel } from '@momokado/dictionary/models/kanji';
import { Word as WordModel } from '@momokado/dictionary/models/word';
import { Card } from '@momokado/library/components/card/card';
import { Card as CardModel } from '@momokado/library/models/card';
import { CardType } from '@momokado/library/models/card-type';
import '@momokado/study/components/direct-question/direct-question.css';
import { Question } from '@momokado/study/models/question';
import { ArrowRightIcon } from '@radix-ui/react-icons';
import { Box, Button, Flex, Heading, Text } from '@radix-ui/themes';
import React from 'react';

/**
 * The props of a direct question.
 */
export interface DirectQuestionProps {
    /**
     * The question.
     */
    value: Question;

    /**
     * The index of the question.
     */
    questionIndex: number;

    /**
     * The number of questions.
     */
    questionCount: number;

    /**
     * Event raised on answer.
     */
    onAnswer?: (answer: WordModel | KanjiModel) => void;

    /**
     * Event raised on continue.
     */
    onContinue?: () => void;
}

/**
 * A direct question.
 */
export function DirectQuestion({
    value,
    questionIndex,
    questionCount,
    onAnswer,
    onContinue,
}: DirectQuestionProps): React.ReactNode {
    const [answered, setAnswered] = React.useState(false);
    const doAnswer = React.useCallback(
        answer => {
            if (answered) return;
            onAnswer?.(answer);
            setAnswered(true);
        },
        [onAnswer, answered],
    );

    const options = React.useMemo(() => shuffle([value.answer, ...value.options]), [value]);

    return (
        <Flex
            className={`direct-question ${answered ? 'direct-question--answered' : 'direct-question--unanswered'}`}
            direction="column"
            gap="5"
        >
            <Bar
                direction={{ initial: 'column', sm: 'row' }}
                align="center"
            >
                <Bar.Start>
                    <Heading>Which is the meaning?</Heading>
                </Bar.Start>
                <Bar.End>
                    <Text
                        color="gray"
                        weight="medium"
                    >
                        Question {questionIndex + 1} out of {questionCount}
                    </Text>
                </Bar.End>
            </Bar>
            <Flex
                direction={{ initial: 'column', sm: 'row' }}
                gap="5"
                align={{ initial: 'center', sm: 'start' }}
            >
                <Box
                    width="100%"
                    style={{ maxWidth: 200 }}
                >
                    <Card
                        value={
                            {
                                type: value.conceptType,
                                content: value.answer,
                            } as CardModel
                        }
                    />
                </Box>

                <Flex
                    direction="column"
                    gap="2"
                    style={{
                        flex: 1,
                    }}
                >
                    {options.map((option, i) => {
                        switch (value.conceptType) {
                            case CardType.WORD:
                                return (
                                    <Flex
                                        key={option.id}
                                        className={`direct-question__option ${option.id === value.answer.id ? 'direct-question__option--solution' : ''}`}
                                        direction="row"
                                        px="5"
                                        py="5"
                                        gap="2"
                                        align="center"
                                        onClick={() => {
                                            doAnswer(option);
                                        }}
                                    >
                                        <Heading className="direct-question__option__letter">
                                            {String.fromCharCode('A'.charCodeAt(0) + i)}
                                        </Heading>
                                        <Word
                                            value={option as WordModel}
                                            hiddenWord
                                        />
                                    </Flex>
                                );
                            case CardType.KANJI:
                                return (
                                    <Flex
                                        key={option.id}
                                        className={`direct-question__option ${option.id === value.answer.id ? 'direct-question__option--solution' : ''}`}
                                        direction="row"
                                        px="5"
                                        py="5"
                                        gap="2"
                                        align="center"
                                        onClick={() => {
                                            doAnswer(option);
                                        }}
                                    >
                                        <Heading className="direct-question__option__letter">
                                            {String.fromCharCode('A'.charCodeAt(0) + i)}
                                        </Heading>
                                        <Kanji
                                            value={option as KanjiModel}
                                            hiddenKanji
                                        />
                                    </Flex>
                                );
                        }
                    })}
                </Flex>
            </Flex>
            <Bar>
                <Bar.End>
                    <Button
                        disabled={!answered}
                        onClick={onContinue}
                    >
                        Continue <ArrowRightIcon />
                    </Button>
                </Bar.End>
            </Bar>
        </Flex>
    );
}
