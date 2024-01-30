import { Deck } from '@momokado/library/models/deck';
import { HeartFilledIcon, HeartIcon, PlusIcon } from '@radix-ui/react-icons';
import { Button, Checkbox, Flex, Popover, Separator, TextFieldInput } from '@radix-ui/themes';
import React, { useCallback, useMemo } from 'react';

/**
 * The props of the select decks view props.
 */
export interface SelectDecksViewProps {
    /**
     * The value.
     */
    value?: Record<number, boolean>;

    /**
     * Event fired when value changes.
     * @param newValue The new value.
     */
    onChange?: (newValue: Record<number, boolean>) => void;

    /**
     * The list of decks.
     */
    decks?: Deck[];

    /**
     * Event fired when a deck should be created.
     * @param name The deck name.
     */
    onCreateDeck?: (name: string) => void;
}

/**
 * The select decks view.
 */
export function SelectDecksView({
    value = {},
    onChange,
    decks = [],
    onCreateDeck,
}: SelectDecksViewProps): React.ReactNode {
    const [newDeckName, setNewDeckName] = React.useState('');
    const doCreateDeck = useCallback(
        event => {
            onCreateDeck?.(newDeckName);
            setNewDeckName('');
            event.preventDefault();
        },
        [newDeckName, onCreateDeck],
    );

    const doChange = useCallback(
        (id: number, newValue: boolean) => {
            onChange?.({
                ...value,
                [id]: newValue,
            });
        },
        [value, onChange],
    );

    const filled = useMemo(() => {
        return Object.values(value).some(value => value);
    }, [value]);

    return (
        <Popover.Root
            onOpenChange={() => {
                setNewDeckName('');
            }}
        >
            <Popover.Trigger>
                <Button
                    variant="soft"
                    size="2"
                >
                    {filled ? (
                        <HeartFilledIcon
                            width="16px"
                            height="16px"
                        />
                    ) : (
                        <HeartIcon
                            width="16px"
                            height="16px"
                        />
                    )}
                </Button>
            </Popover.Trigger>
            <Popover.Content style={{ maxWidth: 300 }}>
                <Flex
                    direction="column"
                    gap="2"
                >
                    {decks.map(deck => (
                        <Flex
                            direction="row"
                            gap="2"
                            align="center"
                            key={deck.id}
                        >
                            <Checkbox
                                checked={value[deck.id] ?? false}
                                onCheckedChange={() => {
                                    doChange(deck.id, !value[deck.id]);
                                }}
                            />{' '}
                            {deck.name}
                        </Flex>
                    ))}
                    {decks.length > 0 && <Separator size="4" />}
                    <Flex
                        direction="row"
                        gap="2"
                        asChild
                    >
                        <form onSubmit={doCreateDeck}>
                            <TextFieldInput
                                placeholder="New deck"
                                value={newDeckName}
                                onChange={event => {
                                    setNewDeckName((event.target as HTMLInputElement).value);
                                }}
                                style={{ flex: 1 }}
                            />
                            <Button
                                variant="solid"
                                type="submit"
                                disabled={newDeckName.length < 1 || newDeckName.length > 256}
                            >
                                <PlusIcon />
                                Add
                            </Button>
                        </form>
                    </Flex>
                </Flex>
            </Popover.Content>
        </Popover.Root>
    );
}
