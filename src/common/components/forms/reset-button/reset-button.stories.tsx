import { Form } from '@momokado/common/components/forms/form/form';
import { ResetButton } from '@momokado/common/components/forms/reset-button/reset-button';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Common/Forms/Reset Button',
    component: ResetButton,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof ResetButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
    render: props => (
        <Form
            initialValues={{}}
            onSubmit={() => undefined}
        >
            <ResetButton {...props}></ResetButton>
        </Form>
    ),
};
