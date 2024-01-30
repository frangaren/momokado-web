import { Kanji } from '@momokado/dictionary/models/kanji';
import { Word } from '@momokado/dictionary/models/word';
import { CardType } from '@momokado/library/models/card-type';
import { QuestionDirection } from '@momokado/study/models/question-direction';
import { QuestionType } from '@momokado/study/models/question-type';

/**
 * A question.
 */
export type Question =
    | {
          /**
           * The type of question.
           */
          type: QuestionType;

          /**
           * The type of concept.
           */
          conceptType: CardType.WORD;

          /**
           * The direction of the question.
           */
          direction: QuestionDirection;

          /**
           * The options of the question.
           */
          options: Word[];

          /**
           * The answer of the question.
           */
          answer: Word;
      }
    | {
          /**
           * The type of question.
           */
          type: QuestionType;

          /**
           * The type of concept.
           */
          conceptType: CardType.KANJI;

          /**
           * The direction of the question.
           */
          direction: QuestionDirection;

          /**
           * The options of the question.
           */
          options: Kanji[];

          /**
           * The answer of the question.
           */
          answer: Kanji;
      };
