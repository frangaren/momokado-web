import { Form } from '@momokado/common/components/forms/form/form';
import { TextField } from '@momokado/common/components/forms/text-field/text-field';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Common/Forms/Text Field',
    component: TextField,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        title: 'Some field',
        description:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin viverra auctor felis, ac dignissim ligula sagittis at. Vivamus a orci ornare, vehicula ligula ac, vestibulum odio.',
        value: '',
        name: 'value',
    },
    render: props => (
        <Form
            initialValues={{
                [props.name]: '',
            }}
            onSubmit={() => undefined}
        >
            <TextField {...props}></TextField>
        </Form>
    ),
};

export const WithTitleDescriptionAndError: Story = {
    name: 'With title, description and error',
    render: () => (
        <Form
            initialValues={{
                value: '',
            }}
            onSubmit={() => undefined}
            initialTouched={{ value: true }}
            validateOnMount
        >
            <TextField
                title="Some field"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin viverra auctor felis, ac dignissim ligula sagittis at. Vivamus a orci ornare, vehicula ligula ac, vestibulum odio."
                name="value"
                validate={() => 'The field has some error.'}
            ></TextField>
        </Form>
    ),
};

export const WithTitleAndDescription: Story = {
    name: 'With title and description',
    render: () => (
        <Form
            initialValues={{
                value: '',
            }}
            onSubmit={() => undefined}
        >
            <TextField
                title="Some field"
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin viverra auctor felis, ac dignissim ligula sagittis at. Vivamus a orci ornare, vehicula ligula ac, vestibulum odio."
                name="value"
            ></TextField>
        </Form>
    ),
};

export const WithTitleAndError: Story = {
    name: 'With title and error',
    render: () => (
        <Form
            initialValues={{
                value: '',
            }}
            onSubmit={() => undefined}
            initialTouched={{ value: true }}
            validateOnMount
        >
            <TextField
                title="Some field"
                name="value"
                validate={() => 'The field has some error.'}
            ></TextField>
        </Form>
    ),
};

export const WithTitle: Story = {
    name: 'With title',
    render: () => (
        <Form
            initialValues={{
                value: '',
            }}
            onSubmit={() => undefined}
        >
            <TextField
                title="Some field"
                name="value"
            ></TextField>
        </Form>
    ),
};

export const WithError: Story = {
    name: 'With error',
    render: () => (
        <Form
            initialValues={{
                value: '',
            }}
            onSubmit={() => undefined}
            initialTouched={{ value: true }}
            validateOnMount
        >
            <TextField
                name="value"
                validate={() => 'The field has some error.'}
            ></TextField>
        </Form>
    ),
};

export const Naked: Story = {
    render: () => (
        <Form
            initialValues={{
                value: '',
            }}
            onSubmit={() => undefined}
        >
            <TextField name="value"></TextField>
        </Form>
    ),
};
