import { Bar } from '@momokado/common/components/bar/bar';
import { NoResults } from '@momokado/dictionary/components/no-results/no-results';
import { Word } from '@momokado/dictionary/components/word/word';
import { Word as WordModel } from '@momokado/dictionary/models/word';
import { Card } from '@momokado/library/models/card';
import { ArrowLeftIcon, ArrowRightIcon } from '@radix-ui/react-icons';
import { Button, Flex, Text } from '@radix-ui/themes';
import React from 'react';

/**
 * A list of words.
 */
export interface WordListProps {
    /**
     * The word value.
     */
    value: WordModel[];

    /**
     * Save button factory.
     */
    saveFactory?: (card: Card) => React.ReactNode;
}

/**
 * Words per page.
 */
const WORDS_PER_PAGE = 20;

/**
 * A word list.
 */
export function WordList({ value, saveFactory }: WordListProps): React.ReactNode {
    const [pageIndex, setPageIndex] = React.useState(0);

    const totalPages = React.useMemo(() => {
        const totalPages = Math.ceil(value.length / WORDS_PER_PAGE);
        return totalPages;
    }, [value]);

    const page = React.useMemo(() => {
        const pageStart = pageIndex * WORDS_PER_PAGE;
        const pageEnd = pageStart + WORDS_PER_PAGE;
        const page = value.slice(pageStart, pageEnd);
        return page;
    }, [value, pageIndex]);

    React.useEffect(() => {
        setPageIndex(0);
    }, [value]);

    if (value.length === 0) return <NoResults />;
    return (
        <Flex
            direction="column"
            gap="7"
        >
            {page.map(word => (
                <Word
                    key={word.id}
                    value={word}
                    saveFactory={saveFactory}
                />
            ))}
            {totalPages > 1 && (
                <Bar>
                    <Bar.Start>
                        <Button
                            variant="ghost"
                            disabled={pageIndex == 0}
                            onClick={() => {
                                setPageIndex(pageIndex - 1);
                            }}
                        >
                            <ArrowLeftIcon
                                width="16"
                                height="16"
                            />
                            Previous
                        </Button>
                    </Bar.Start>
                    <Bar.Center>
                        <Text
                            color="gray"
                            size="1"
                        >
                            Page {pageIndex + 1} out of {totalPages}
                        </Text>
                    </Bar.Center>
                    <Bar.End>
                        <Button
                            variant="ghost"
                            disabled={pageIndex == totalPages - 1}
                            onClick={() => {
                                setPageIndex(pageIndex + 1);
                            }}
                        >
                            Next
                            <ArrowRightIcon
                                width="16"
                                height="16"
                            />
                        </Button>
                    </Bar.End>
                </Bar>
            )}
        </Flex>
    );
}
