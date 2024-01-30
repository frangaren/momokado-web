import { useGetQuestionsQuery } from '@momokado/study/api/get-questions/get-questions.query';
import { useReviewMutation } from '@momokado/study/api/review/review.mutation';
import { ReviewRating } from '@momokado/study/models/review-rating';
import { StudyView } from '@momokado/study/views/study.view';
import React from 'react';
import { useParams } from 'react-router-dom';

/**
 * Reviews faster than this time are easy.
 */
const EASY_TIME = 5;

/**
 * Reviews between {@link EASY_TIME} and this are normal.
 */
const NORMAL_TIME = 20;

/**
 * Reviews between {@link NORMAL_TIME} and this are hard.
 */
const HARD_TIME = 45;

/**
 * The props for the study controller.
 */
export interface StudyControllerProps {}

/**
 * The study view controller.
 */
export function StudyController({}: StudyControllerProps): React.ReactNode {
    const { id } = useParams();

    const {
        data: questionsData,
        isFetched,
        isRefetching,
    } = useGetQuestionsQuery(parseInt(id!), {
        enabled: id !== undefined,
        refetchOnMount: true,
    });

    const { mutate: review } = useReviewMutation();
    const doAnswer = React.useCallback(
        (question, correct, time) => {
            let rating: ReviewRating;
            if (correct) {
                if (time < EASY_TIME) rating = ReviewRating.EASY;
                else if (time < NORMAL_TIME) rating = ReviewRating.GOOD;
                else if (time < HARD_TIME) rating = ReviewRating.HARD;
                else rating = ReviewRating.AGAIN;
            } else {
                rating = ReviewRating.AGAIN;
            }
            review({
                conceptType: question.conceptType,
                conceptId: question.answer.id,
                rating: rating,
            });
        },
        [review],
    );

    if (isFetched && !isRefetching) {
        return (
            <StudyView
                value={questionsData!.questions}
                onAnswer={doAnswer}
            />
        );
    }
    return undefined;
}
