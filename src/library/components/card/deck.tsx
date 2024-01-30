import { Deck as DeckModel } from '@momokado/library/models/deck';
import { AspectRatio, Box, Card, Flex, Heading } from '@radix-ui/themes';

/**
 * The props for a deck.
 */
export interface DeckProps {
    /**
     * The deck.
     */
    value: DeckModel;

    /**
     * An event raised when a card is renamed.
     * @param newName The new name.
     */
    onRename?: (newName: string) => void;

    /**
     * An event raised when a card is deleted.
     */
    onDelete?: () => void;
}

export function Deck({ value, onRename, onDelete }: DeckProps): React.ReactNode {
    return (
        <Card>
            <Box p="1">
                <AspectRatio
                    style={{
                        backgroundColor: 'var(--accent-3)',
                        borderRadius: 'max(var(--radius-2), var(--radius-full))',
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
                        <Heading align="center">{value.name}</Heading>
                    </Flex>
                </AspectRatio>
            </Box>
        </Card>
    );
}
