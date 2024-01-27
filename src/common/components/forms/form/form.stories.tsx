import { Form } from '@momokado/common/components/forms/form/form';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Common/Forms/Form',
    component: Form,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        initialValues: {},
    },
};
