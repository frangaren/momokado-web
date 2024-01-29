import { Kanji } from '@momokado/dictionary/components/kanji/kanji';
import { NoResults } from '@momokado/dictionary/components/no-results/no-results';
import { Kanji as KanjiModel } from '@momokado/dictionary/models/kanji';
import { Flex } from '@radix-ui/themes';

/**
 * A list of kanji.
 */
export interface KanjiListProps {
    /**
     * The kanji value.
     */
    value: KanjiModel[];
}

/**
 * The kanji list.
 */
export function KanjiList({ value }: KanjiListProps): React.ReactNode {
    if (value.length === 0) return <NoResults />;
    return (
        <Flex
            direction="column"
            gap="5"
        >
            {value.map(kanji => (
                <Kanji
                    key={kanji.id}
                    value={kanji}
                />
            ))}
        </Flex>
    );
}
