import { DirectQuestion } from '@momokado/study/components/direct-question/direct-question';
import { InverseQuestion } from '@momokado/study/components/inverse-question/inverse-question';
import { Question as QuestionModel } from '@momokado/study/models/question';
import { QuestionDirection } from '@momokado/study/models/question-direction';
import React, { useEffect } from 'react';

/**
 * The props of a question.
 */
export interface QuestionProps {
    /**
     * The question.
     */
    value: QuestionModel;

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
     * @param question The question.
     * @param correct Is the answer correct?
     * @param time The time it took the user to answer in seconds.
     */
    onAnswer?: (question: QuestionModel, correct: boolean, time: number) => void;

    /**
     * Event raised on continue.
     */
    onContinue?: () => void;
}

/**
 * A question.
 */
export function Question({
    value,
    questionIndex,
    questionCount,
    onAnswer,
    onContinue,
}: QuestionProps): React.ReactNode {
    const start = React.useRef(new Date());
    useEffect(() => {
        start.current = new Date();
    }, [value]);
    const doAnswer = React.useCallback(
        answer => {
            const now = new Date();
            const timeElapsed = now.getTime() - start.current.getTime();
            onAnswer?.(value, answer.id === value.answer.id, timeElapsed / 1000);
        },
        [onAnswer, start, value],
    );
    switch (value.direction) {
        case QuestionDirection.DIRECT:
            return (
                <DirectQuestion
                    value={value}
                    questionIndex={questionIndex}
                    questionCount={questionCount}
                    onAnswer={doAnswer}
                    onContinue={onContinue}
                />
            );
        case QuestionDirection.INVERSE:
            return (
                <InverseQuestion
                    value={value}
                    questionIndex={questionIndex}
                    questionCount={questionCount}
                    onAnswer={doAnswer}
                    onContinue={onContinue}
                />
            );
        default:
            return undefined;
    }
}
