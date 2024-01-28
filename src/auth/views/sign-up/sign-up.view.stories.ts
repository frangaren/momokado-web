import { SignUpView } from '@momokado/auth/views/sign-up/sign-up.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Sign up',
    component: SignUpView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof SignUpView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};
