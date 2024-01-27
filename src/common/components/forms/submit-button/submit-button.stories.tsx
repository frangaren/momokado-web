import { Form } from '@momokado/common/components/forms/form/form';
import { SubmitButton } from '@momokado/common/components/forms/submit-button/submit-button';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Common/Forms/Submit Button',
    component: SubmitButton,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof SubmitButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
    render: props => (
        <Form
            initialValues={{}}
            onSubmit={() => undefined}
        >
            <SubmitButton {...props}></SubmitButton>
        </Form>
    ),
};
