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

export const WithSignInAndSignUp: Story = {
    name: 'With sign in and sign up',
    args: {
        withSignIn: true,
        withSignUp: true,
    },
};
