import '@momokado/library/components/deck/deck.css';
import { Deck as DeckModel } from '@momokado/library/models/deck';
import { AspectRatio, Box, Flex, Heading } from '@radix-ui/themes';
import { Link as RouterLink } from 'react-router-dom';

/**
 * The props for a deck.
 */
export interface DeckProps {
    /**
     * The deck.
     */
    value: DeckModel;
}

/**
 * A deck.
 */
export function Deck({ value }: DeckProps): React.ReactNode {
    return (
        <Box
            className="deck"
            position="relative"
        >
            <Box
                className="deck__card deck__card--1"
                position="absolute"
                width="100%"
                p="3"
                style={{
                    height: '50%',
                    border: '1px solid var(--gray-5)',
                    borderRadius: 'max(var(--radius-4), var(--radius-full))',
                    backgroundColor: 'var(--color-background)',
                }}
            >
                <AspectRatio
                    style={{
                        backgroundColor: 'var(--accent-4)',
                        borderRadius: 'max(var(--radius-3), var(--radius-full))',
                    }}
                    ratio={0.62}
                ></AspectRatio>
            </Box>
            <Box
                className="deck__card deck__card--2"
                position="absolute"
                width="100%"
                p="3"
                style={{
                    height: '50%',
                    border: '1px solid var(--gray-5)',
                    borderRadius: 'max(var(--radius-4), var(--radius-full))',
                    backgroundColor: 'var(--color-background)',
                }}
            >
                <AspectRatio
                    style={{
                        backgroundColor: 'var(--accent-4)',
                        borderRadius: 'max(var(--radius-3), var(--radius-full))',
                    }}
                    ratio={0.62}
                ></AspectRatio>
            </Box>
            <Box
                className="deck__card deck__card--3"
                position="absolute"
                width="100%"
                p="3"
                style={{
                    height: '50%',
                    border: '1px solid var(--gray-5)',
                    borderRadius: 'max(var(--radius-4), var(--radius-full))',
                    backgroundColor: 'var(--color-background)',
                }}
            >
                <AspectRatio
                    style={{
                        backgroundColor: 'var(--accent-4)',
                        borderRadius: 'max(var(--radius-3), var(--radius-full))',
                    }}
                    ratio={0.62}
                ></AspectRatio>
            </Box>
            <Box
                className="deck"
                position="relative"
                style={{
                    borderRadius: 'var(--radius-1)',
                    border: '1px solid var(--accent-4)',
                    boxShadow: '1px 1px 5px 4px rgba(0, 0, 0, 0.05)',
                    backgroundColor: 'var(--accent-3)',
                }}
            >
                <RouterLink to={`/deck/${value.id}`}>
                    <AspectRatio ratio={0.62}>
                        <Box
                            position="absolute"
                            style={{
                                top: '-1px',
                                width: '38%',
                                height: '14%',
                                left: '31%',
                                backgroundColor: 'var(--color-panel)',
                                borderRadius: '0 0 100vh 100vh',
                                border: '1px solid',
                                borderColor: 'var(--gray-5) var(--accent-4) var(--accent-4)',
                                overflow: 'hidden',
                                boxShadow: '0 -5px 5px -1px rgba(0, 0, 0, 0.05) inset',
                            }}
                        >
                            <Box
                                position="absolute"
                                style={{
                                    top: 'var(--space-3)',
                                    width: '100%',
                                    height: '100%',
                                    backgroundColor: 'var(--accent-a5)',
                                }}
                            ></Box>
                        </Box>
                        <Flex
                            direction="column"
                            align="center"
                            justify="center"
                            height="100%"
                            width="100%"
                        >
                            <Flex
                                direction="row"
                                justify="center"
                                align="center"
                                width="100%"
                                height="9"
                                style={{
                                    margin: '0 -1px',
                                    backgroundColor: 'var(--accent-5)',
                                    boxShadow: '-1px 0 0 0 var(--accent-6), 1px 0 0 0 var(--accent-6)',
                                }}
                            >
                                <Heading
                                    size="5"
                                    align="center"
                                    style={{ color: 'var(--accent-11)' }}
                                >
                                    {value.name}
                                </Heading>
                            </Flex>
                        </Flex>
                    </AspectRatio>
                </RouterLink>
            </Box>
        </Box>
    );
}
