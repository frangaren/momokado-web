import { HeartIcon, PlusIcon } from '@radix-ui/react-icons';
import { AspectRatio, Box, Flex, HoverCard, Text } from '@radix-ui/themes';
import { Link as RouterLink } from 'react-router-dom';

/**
 * The props for the add card card.
 */
export interface AddCardCardProps {}

/**
 * The props for the add card card.
 */
export function AddCardCard({}: AddCardCardProps): React.ReactNode {
    return (
        <HoverCard.Root>
            <HoverCard.Trigger>
                <Box
                    p="3"
                    style={{
                        border: '1px solid var(--gray-5)',
                        borderRadius: 'max(var(--radius-4), var(--radius-full))',
                        boxShadow: '1px 1px 5px 4px rgba(0, 0, 0, 0.05)',
                    }}
                    asChild
                >
                    <RouterLink to="/">
                        <AspectRatio ratio={0.62}>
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
                                        color: 'var(--gray-6)',
                                    }}
                                />
                            </Flex>
                        </AspectRatio>
                    </RouterLink>
                </Box>
            </HoverCard.Trigger>
            <HoverCard.Content>
                <Flex>
                    <Text
                        size="2"
                        style={{ maxWidth: 300 }}
                    >
                        You can add new cards to the collection form the search results. Just press the <HeartIcon />.
                        This card creation button will redirect you to the search page.
                    </Text>
                </Flex>
            </HoverCard.Content>
        </HoverCard.Root>
    );
}
