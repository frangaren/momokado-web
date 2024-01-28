import { SignInView } from '@momokado/auth/views/sign-in/sign-in.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Sign in',
    component: SignInView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof SignInView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};
