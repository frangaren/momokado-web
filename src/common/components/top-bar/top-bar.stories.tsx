import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Common/Top Bar',
    component: TopBar,
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof TopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};

export const SignedOut: Story = {
    name: 'Signed out',
    args: {
        signedIn: false,
        signedOut: true,
    },
};

export const SignedIn: Story = {
    name: 'Signed in',
    args: {
        signedIn: true,
        signedOut: false,
    },
};
