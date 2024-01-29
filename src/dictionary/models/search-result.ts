import { Kanji } from '@momokado/dictionary/models/kanji';
import { SearchMode } from '@momokado/dictionary/models/search-mode';
import { Word } from '@momokado/dictionary/models/word';

/**
 * The result of a search.
 */
export interface SearchResults {
    /**
     * The search mode.
     */
    mode: Exclude<SearchMode, typeof SearchMode.AUTO>;

    /**
     * The search result parts.
     */
    parts: SearchResultToken[];
}

/**
 * A search result token.
 */
export interface SearchResultToken {
    /**
     * The token, if any.
     */
    token?: string;

    /**
     * The part of the speech, if any.
     */
    partOfSpeech?: PartOfSpeech;

    /**
     * The kanji found.
     */
    kanji: Kanji[];

    /**
     * The words found.
     */
    words: Word[];
}

/**
 * Part of the speech enum.
 */
export enum PartOfSpeech {
    NOUN = '名詞',
    PREFIX = '接頭詞',
    VERB = '動詞',
    ADJECTIVE = '形容詞',
    ADVERB = '副詞',
    ADNOMINAL = '連体詞',
    CONJUNCTION = '接続詞',
    PARTICLE = '助詞',
    AUXILIARY_VERB = '助動詞',
    INTERJECTION = '感動詞',
    SYMBOL = '記号',
    FILLERS = 'フィラー',
    OTHERS = 'その他',
}
