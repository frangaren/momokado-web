import { InjectionSlot } from '@momokado/common/components/injection/injection-slot';
import { useInjectionSlots } from '@momokado/common/components/injection/use-injection-slots';
import { Box, Flex, Heading } from '@radix-ui/themes';
import { Meta, StoryObj } from '@storybook/react';
import React from 'react';

const meta = {
    title: 'Common/Injection/Injection Slot',
    component: InjectionSlot,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A component that injects something in a slot of its parent component (if available).',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        token: {
            type: 'string',
            description: 'The injection slot where to inject the component.',
        },
    },
} satisfies Meta<typeof InjectionSlot>;

export default meta;
type Story = StoryObj<typeof meta>;

interface ComponentWithSlotsProps {
    children?: React.ReactNode | undefined;
}

function DecorativeBox(): React.ReactNode {
    return (
        <Box
            width="9"
            height="9"
            style={{
                backgroundColor: 'var(--accent-9)',
                borderRadius: 'max(var(--radius-2), var(--radius-full))',
            }}
        />
    );
}

function ComponentWithSlots({ children }: ComponentWithSlotsProps): React.ReactNode {
    const { A, B, C } = useInjectionSlots(children);
    return (
        <Flex
            direction="row"
            gap="9"
        >
            <Flex
                direction="column"
                gap="2"
            >
                <Heading align="center">A</Heading>
                <Box
                    width="9"
                    height="9"
                    style={{
                        backgroundColor: 'var(--gray-a3)',
                        borderRadius: 'max(var(--radius-2), var(--radius-full))',
                    }}
                >
                    {A}
                </Box>
            </Flex>
            <Flex
                direction="column"
                gap="2"
            >
                <Heading align="center">B</Heading>
                <Box
                    width="9"
                    height="9"
                    style={{
                        backgroundColor: 'var(--gray-a3)',
                        borderRadius: 'max(var(--radius-2), var(--radius-full))',
                    }}
                >
                    {B}
                </Box>
            </Flex>
            <Flex
                direction="column"
                gap="2"
            >
                <Heading align="center">C</Heading>
                <Box
                    width="9"
                    height="9"
                    style={{
                        backgroundColor: 'var(--gray-a3)',
                        borderRadius: 'max(var(--radius-2), var(--radius-full))',
                    }}
                >
                    {C}
                </Box>
            </Flex>
        </Flex>
    );
}

export const Default: Story = {
    args: {
        token: 'A',
    },
    render: props => (
        <ComponentWithSlots>
            <InjectionSlot {...props}>
                <DecorativeBox />
            </InjectionSlot>
        </ComponentWithSlots>
    ),
};
