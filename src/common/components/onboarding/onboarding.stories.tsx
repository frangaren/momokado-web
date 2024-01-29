import { Onboarding } from '@momokado/common/components/onboarding/onboarding';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Common/Onboarding',
    component: Onboarding,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof Onboarding>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        signedIn: false,
        signedOut: true,
    },
};
