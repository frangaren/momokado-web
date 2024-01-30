import { PlusIcon } from '@radix-ui/react-icons';
import { AspectRatio, Box, Button, Flex, Popover, TextFieldInput } from '@radix-ui/themes';
import React, { ForwardedRef } from 'react';

/**
 * The props for the add deck deck.
 */
export interface AddDeckDeckProps {
    /**
     * Event raised on created.
     */
    onCreate?: (name: string) => void;
}

/**
 * The add deck deck.
 */
export const AddDeckDeck = React.forwardRef(function (
    { onCreate }: AddDeckDeckProps,
    ref: ForwardedRef<HTMLDivElement>,
): React.ReactNode {
    const [newDeckName, setNewDeckName] = React.useState('');

    const doCreateDeck = React.useCallback(
        event => {
            onCreate?.(newDeckName);
            setNewDeckName('');
            event.preventDefault();
        },
        [onCreate, newDeckName],
    );

    return (
        <Popover.Root
            onOpenChange={() => {
                setNewDeckName('');
            }}
        >
            <Popover.Trigger>
                <Box
                    ref={ref}
                    position="relative"
                    style={{
                        borderRadius: 'var(--radius-1)',
                        border: '1px solid var(--accent-4)',
                        boxShadow: '1px 1px 5px 4px rgba(0, 0, 0, 0.05)',
                        opacity: 1,
                    }}
                >
                    <AspectRatio
                        style={{
                            borderRadius: 'var(--radius-1)',
                            backgroundColor: 'var(--accent-3)',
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
                            <PlusIcon
                                width="68%"
                                height="68%"
                                style={{
                                    color: 'var(--accent-5)',
                                }}
                            />
                        </Flex>
                    </AspectRatio>
                </Box>
            </Popover.Trigger>
            <Popover.Content style={{ maxWidth: 300 }}>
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
                        <Popover.Close>
                            <Button
                                variant="solid"
                                type="submit"
                                disabled={newDeckName.length < 1 || newDeckName.length > 256}
                            >
                                <PlusIcon />
                                Add
                            </Button>
                        </Popover.Close>
                    </form>
                </Flex>
            </Popover.Content>
        </Popover.Root>
    );
});
