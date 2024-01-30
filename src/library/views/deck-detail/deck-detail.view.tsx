import { Bar } from '@momokado/common/components/bar/bar';
import { Kanji } from '@momokado/dictionary/components/kanji/kanji';
import { Word } from '@momokado/dictionary/components/word/word';
import { AddCardCard } from '@momokado/library/components/add-card-card/add-card-card';
import { Card } from '@momokado/library/components/card/card';
import { Card as CardModel } from '@momokado/library/models/card';
import { CardType } from '@momokado/library/models/card-type';
import { Deck } from '@momokado/library/models/deck';
import { CheckIcon, Cross1Icon, MinusCircledIcon, Pencil1Icon, RocketIcon, TrashIcon } from '@radix-ui/react-icons';
import { Box, Button, Dialog, Flex, Grid, Heading, Popover, TextFieldInput } from '@radix-ui/themes';
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

/**
 * The deck detail props.
 */
export interface DeckDetailViewProps {
    /**
     * The value of the deck.
     */
    value: Deck;

    /**
     * An event raise when the deck is renamed.
     */
    onRename?: (newName: string) => void;

    /**
     * An event raised on delete.
     */
    onDelete?: () => void;

    /**
     * An event raised when a card is removed from deck.
     */
    onRemoveCard?: (card: CardModel) => void;
}

/**
 * The deck detail view.
 */
export function DeckDetailView({ value, onRename, onDelete, onRemoveCard }: DeckDetailViewProps): React.ReactNode {
    const [newDeckName, setNewDeckName] = React.useState(value.name);

    const doRenameDeck = React.useCallback(
        event => {
            onRename?.(newDeckName);
            setNewDeckName('');
            event.preventDefault();
        },
        [onRename, newDeckName],
    );

    const doDeleteDeck = React.useCallback(() => {
        onDelete?.();
    }, [onDelete]);

    const doRemoveCard = React.useCallback(
        card => {
            onRemoveCard?.(card);
        },
        [onRemoveCard],
    );

    return (
        <Flex
            direction="column"
            gap="5"
        >
            <Bar
                direction="row"
                gap="3"
            >
                <Bar.Start>
                    <Heading>{value.name}</Heading>
                    <Popover.Root
                        onOpenChange={() => {
                            setNewDeckName(value.name);
                        }}
                    >
                        <Popover.Trigger>
                            <Button variant="ghost">
                                <Pencil1Icon />
                            </Button>
                        </Popover.Trigger>
                        <Popover.Content style={{ maxWidth: 300 }}>
                            <Flex
                                direction="row"
                                gap="2"
                                asChild
                            >
                                <form onSubmit={doRenameDeck}>
                                    <TextFieldInput
                                        value={newDeckName}
                                        onChange={event => {
                                            setNewDeckName((event.target as HTMLInputElement).value);
                                        }}
                                        style={{ flex: 1 }}
                                    />
                                    <Popover.Close>
                                        <Button
                                            variant="solid"
                                            type="submit"
                                            disabled={newDeckName.length < 1 || newDeckName.length > 256}
                                        >
                                            <CheckIcon />
                                            Save
                                        </Button>
                                    </Popover.Close>
                                </form>
                            </Flex>
                        </Popover.Content>
                    </Popover.Root>
                </Bar.Start>
                <Bar.End>
                    <Button asChild>
                        <RouterLink to={`/deck/${value.id}/study`}>
                            <RocketIcon />
                            Study
                        </RouterLink>
                    </Button>
                </Bar.End>
            </Bar>
            <Grid
                columns={{ initial: '2', sm: '4' }}
                gap="5"
            >
                {value.cards.map(card => {
                    return (
                        <Dialog.Root key={card.type + card.content.id}>
                            <Dialog.Trigger>
                                <Card value={card} />
                            </Dialog.Trigger>
                            <Dialog.Content style={{ maxWidth: 450 }}>
                                <Box position="relative">
                                    <Dialog.Close>
                                        <Box
                                            position="absolute"
                                            style={{
                                                top: 'calc(-1 * var(--space-2))',
                                                right: 'calc(-1 * var(--space-1))',
                                            }}
                                        >
                                            <Cross1Icon />
                                        </Box>
                                    </Dialog.Close>
                                    {card.type === CardType.KANJI && <Kanji value={card.content} />}
                                    {card.type === CardType.WORD && <Word value={card.content} />}
                                    <Bar mt="5">
                                        <Bar.Start>
                                            <Dialog.Close>
                                                <Button
                                                    variant="soft"
                                                    onClick={() => {
                                                        doRemoveCard(card);
                                                    }}
                                                >
                                                    <MinusCircledIcon />
                                                    Remove from deck
                                                </Button>
                                            </Dialog.Close>
                                        </Bar.Start>
                                    </Bar>
                                </Box>
                            </Dialog.Content>
                        </Dialog.Root>
                    );
                })}
                <AddCardCard />
            </Grid>
            <Flex
                direction="row"
                justify="center"
            >
                <Button
                    variant="soft"
                    onClick={doDeleteDeck}
                >
                    <TrashIcon /> Delete deck
                </Button>
            </Flex>
        </Flex>
    );
}
