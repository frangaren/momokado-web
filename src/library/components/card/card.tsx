import '@momokado/library/components/card/card.css';
import { Card as CardModel } from '@momokado/library/models/card';
import { CardType } from '@momokado/library/models/card-type';
import { AspectRatio, Box, Flex, Heading } from '@radix-ui/themes';
import React, { ForwardedRef, MouseEventHandler } from 'react';

/**
 * The props for a card.
 */
export interface CardProps {
    /**
     * The card.
     */
    value: CardModel;

    /**
     * On click prop.
     */
    onClick?: MouseEventHandler<HTMLDivElement>;
}

/**
 * A card component.
 */
export const Card = React.forwardRef(function (
    { value, onClick }: CardProps,
    ref: ForwardedRef<HTMLDivElement>,
): React.ReactNode {
    let title;
    switch (value.type) {
        case CardType.KANJI:
            title = value.content.kanji;
            break;
        case CardType.WORD:
            title = value.content.word;
            break;
    }
    return (
        <Box
            p="3"
            ref={ref}
            style={{
                border: '1px solid var(--gray-5)',
                borderRadius: 'max(var(--radius-4), var(--radius-full))',
                backgroundColor: 'var(--color-background)',
            }}
            className="card"
            onClick={onClick}
        >
            <AspectRatio
                style={{
                    backgroundColor: 'var(--accent-4)',
                    borderRadius: 'max(var(--radius-3), var(--radius-full))',
                }}
                ratio={0.62}
            >
                <Flex
                    direction="column"
                    align="center"
                    justify="center"
                    height="100%"
                    width="100%"
                >
                    <Heading
                        align="center"
                        style={{ color: 'var(--accent-9)' }}
                        size={value.type === CardType.KANJI ? '9' : '6'}
                        weight={value.type === CardType.KANJI ? 'light' : 'bold'}
                    >
                        {title}
                    </Heading>
                </Flex>
            </AspectRatio>
        </Box>
    );
});
