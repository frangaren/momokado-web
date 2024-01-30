import { Kanji } from '@momokado/dictionary/models/kanji';
import { Word } from '@momokado/dictionary/models/word';
import { CardType } from '@momokado/library/models/card-type';

/**
 * A card.
 */
export type Card =
    | {
          /**
           * The type of card.
           */
          type: CardType.KANJI;

          /**
           * The content.
           */
          content: Kanji;
      }
    | {
          /**
           * The type of card.
           */
          type: CardType.WORD;

          /**
           * The content.
           */
          content: Word;
      };
