import { Bar } from '@momokado/common/components/bar/bar';
import { AddCardCard } from '@momokado/library/components/add-card-card/add-card-card';
import { Card } from '@momokado/library/components/card/card';
import { CardType } from '@momokado/library/models/card-type';
import { Deck } from '@momokado/library/models/deck';
import { CheckIcon, Pencil1Icon, TrashIcon } from '@radix-ui/react-icons';
import { Button, Flex, Grid, Heading, Popover, TextFieldInput } from '@radix-ui/themes';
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
}

/**
 * The deck detail view.
 */
export function DeckDetailView({ value, onRename, onDelete }: DeckDetailViewProps): React.ReactNode {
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
            </Bar>
            <Grid
                columns={{ initial: '2', sm: '4' }}
                gap="5"
            >
                {value.cards.map(card => {
                    let title;
                    switch (card.type) {
                        case CardType.KANJI:
                            title = card.content.kanji;
                            break;
                        case CardType.WORD:
                            title = card.content.word;
                            break;
                    }
                    return (
                        <RouterLink to={`/?q=${encodeURIComponent(title)}`}>
                            <Card
                                key={card.type + card.content.id}
                                value={card}
                            />
                        </RouterLink>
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
