import { shuffle } from '@momokado/common/util/shuffle';
import { Question } from '@momokado/study/components/question/question';
import { Question as QuestionModel } from '@momokado/study/models/question';
import { StudyFinishedView } from '@momokado/study/views/study-finished.view';
import React from 'react';

/**
 * The props of the study view.
 */
export interface StudyViewProps {
    /**
     * The value to present.
     */
    value: QuestionModel[];

    /**
     * Event raised when a question is answererd.
     * @param question The question.
     * @param correct Is the answer correct?
     * @param time The time it took the user to answer in seconds.
     */
    onAnswer?: (question: QuestionModel, correct: boolean, time: number) => void;
}

/**
 * The study view.
 */
export function StudyView({ value: orderedValues, onAnswer }: StudyViewProps): React.ReactNode {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const values = React.useMemo(() => shuffle(orderedValues), [orderedValues]);
    const onContinue = React.useCallback(() => {
        setCurrentIndex(currentIndex + 1);
    }, [currentIndex]);

    if (currentIndex >= values.length) {
        return <StudyFinishedView />;
    } else {
        return (
            <Question
                key={currentIndex}
                value={values[currentIndex]!}
                questionIndex={currentIndex}
                questionCount={values.length}
                onContinue={onContinue}
                onAnswer={onAnswer}
            />
        );
    }
}
