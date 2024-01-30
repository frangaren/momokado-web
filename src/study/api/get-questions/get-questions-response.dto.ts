import { Question } from '@momokado/study/models/question';

/**
 * The get questions response
 */
export interface GetQuestionsResponse {
    /**
     * The list of questions.
     */
    questions: Question[];
}
