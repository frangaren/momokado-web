import '@momokado/dictionary/components/kanji/kanji.css';
import { Kanji as KanjiModel } from '@momokado/dictionary/models/kanji';
import { Flex, Heading, Text } from '@radix-ui/themes';

/**
 * The props for a kanji.
 */
export interface KanjiProps {
    /**
     * The value.
     */
    value: KanjiModel;
}

/**
 * A kanji
 */
export function Kanji({ value }: KanjiProps): React.ReactNode {
    return (
        <Flex
            direction="column"
            gap="2"
        >
            <Flex
                direction="row"
                gap="2"
                align="center"
            >
                <Heading size="5">{value.kanji}</Heading>
                <Text weight="bold">（　</Text>
                <Text
                    color="gray"
                    align="center"
                >
                    {value.readings.join('　・　')}
                </Text>
                <Text weight="bold">　）</Text>
            </Flex>

            <Flex
                direction="column"
                m="0"
                pl="2"
                gap="2"
                className="kanji-meaning-list"
                asChild
            >
                <ol>
                    {value.meanings.map((meaning, i) => (
                        <Text asChild>
                            <li
                                key={i}
                                className="kanji-meaning-list__item"
                            >
                                {meaning}
                            </li>
                        </Text>
                    ))}
                </ol>
            </Flex>
        </Flex>
    );
}
