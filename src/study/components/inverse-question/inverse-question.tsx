import { Bar } from '@momokado/common/components/bar/bar';
import { shuffle } from '@momokado/common/util/shuffle';
import { Kanji } from '@momokado/dictionary/components/kanji/kanji';
import { Word } from '@momokado/dictionary/components/word/word';
import { Kanji as KanjiModel } from '@momokado/dictionary/models/kanji';
import { Word as WordModel } from '@momokado/dictionary/models/word';
import { Card } from '@momokado/library/components/card/card';
import { Card as CardModel } from '@momokado/library/models/card';
import { CardType } from '@momokado/library/models/card-type';
import '@momokado/study/components/inverse-question/inverse-question.css';
import { Question } from '@momokado/study/models/question';
import { ArrowRightIcon } from '@radix-ui/react-icons';
import { Box, Button, Flex, Grid, Heading, Text } from '@radix-ui/themes';
import React from 'react';

/**
 * The props of a inverse question.
 */
export interface InverseQuestionProps {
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
 * A inverse question.
 */
export function InverseQuestion({
    value,
    questionIndex,
    questionCount,
    onAnswer,
    onContinue,
}: InverseQuestionProps): React.ReactNode {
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
            className={`inverse-question ${answered ? 'inverse-question--answered' : 'inverse-question--unanswered'}`}
            direction="column"
            gap="5"
        >
            <Bar
                direction={{ initial: 'column', sm: 'row' }}
                align="center"
            >
                <Bar.Start>
                    <Heading>Whose meaning it is?</Heading>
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
                className={`inverse-question__question`}
                direction="row"
                px="5"
                py="5"
                gap="2"
                align="center"
            >
                {value.conceptType === CardType.WORD && (
                    <Word
                        value={value.answer}
                        hiddenWord
                    />
                )}
                {value.conceptType === CardType.KANJI && (
                    <Kanji
                        value={value.answer}
                        hiddenKanji
                    />
                )}
            </Flex>
            <Grid
                columns={{ initial: '2', sm: '4' }}
                gap="5"
            >
                {options.map((option, i) => (
                    <Flex
                        key={option.id}
                        className={`inverse-question__option ${option.id === value.answer.id ? 'inverse-question__option--solution' : ''}`}
                        direction="column"
                        gap="2"
                        align="center"
                    >
                        <Heading className="inverse-question__option__letter">
                            {String.fromCharCode('A'.charCodeAt(0) + i)}
                        </Heading>
                        <Box width="100%">
                            <Card
                                value={
                                    {
                                        type: value.conceptType,
                                        content: option,
                                    } as CardModel
                                }
                                color={answered ? (option.id === value.answer.id ? 'green' : 'red') : 'ruby'}
                                onClick={
                                    answered
                                        ? undefined
                                        : () => {
                                              doAnswer(option);
                                          }
                                }
                            />
                        </Box>
                    </Flex>
                ))}
            </Grid>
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
