import { Kanji } from '@momokado/dictionary/components/kanji/kanji';
import { NoResults } from '@momokado/dictionary/components/no-results/no-results';
import { Kanji as KanjiModel } from '@momokado/dictionary/models/kanji';
import { Card } from '@momokado/library/models/card';
import { Flex } from '@radix-ui/themes';

/**
 * A list of kanji.
 */
export interface KanjiListProps {
    /**
     * The kanji value.
     */
    value: KanjiModel[];

    /**
     * Save button factory.
     */
    saveFactory?: (card: Card) => React.ReactNode;
}

/**
 * The kanji list.
 */
export function KanjiList({ value, saveFactory }: KanjiListProps): React.ReactNode {
    if (value.length === 0) return <NoResults />;

    return (
        <Flex
            direction="column"
            gap="7"
        >
            {value.map(kanji => (
                <Kanji
                    key={kanji.id}
                    value={kanji}
                    saveFactory={saveFactory}
                />
            ))}
        </Flex>
    );
}
