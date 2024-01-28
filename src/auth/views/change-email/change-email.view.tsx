import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { Form } from '@momokado/common/components/forms/form/form';
import { SubmitButton } from '@momokado/common/components/forms/submit-button/submit-button';
import { TextField } from '@momokado/common/components/forms/text-field/text-field';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { ArrowRightIcon, HomeIcon } from '@radix-ui/react-icons';
import { Button, Text } from '@radix-ui/themes';
import { isEmail } from 'class-validator';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * The props for the change email view.
 */
export interface ChangeEmailViewProps {
    /**
     * The initial email.
     */
    initialEmail?: string;

    /**
     * Is there an error with the password?
     */
    isError?: boolean;

    /**
     * Sign out event.
     */
    onSignOut?: () => void;

    /**
     * On submit event.
     */
    onSubmit?: (values: { newEmail: string; password: string }) => void;
}

/**
 * The change email view.
 */
export function ChangeEmailView({
    initialEmail = '',
    onSignOut,
    onSubmit,
    isError = false,
}: ChangeEmailViewProps): React.ReactNode {
    const doSignOut = React.useCallback(() => onSignOut?.(), [onSignOut]);
    const doSubmit = React.useCallback(values => onSubmit?.(values), [onSubmit]);
    return (
        <AppContainer>
            <TopBar
                withSettings
                onSignOut={doSignOut}
            />
            <Form
                title="Change email"
                initialValues={{
                    newEmail: initialEmail,
                    password: '',
                }}
                validateOnMount
                onSubmit={doSubmit}
            >
                <TextField
                    name="newEmail"
                    title="New email"
                    description="The next time you sign in you will need to use this email. Also, new communications will be sent here. You will receive a verification mail before you are able to sign in again."
                    validate={validateEmail}
                    type="text"
                />
                <TextField
                    name="password"
                    title="Current password"
                    description="We want to confirm that it is really you doing the change!"
                    type="password"
                />
                {isError && (
                    <Text
                        size="1"
                        color="red"
                    >
                        The password provided is incorrect.
                    </Text>
                )}
                <Bar>
                    <Bar.Start>
                        <Button
                            variant="soft"
                            type="button"
                            asChild
                        >
                            <Link to="/">
                                <HomeIcon /> Back to home
                            </Link>
                        </Button>
                    </Bar.Start>
                    <Bar.End>
                        <SubmitButton>
                            Continue <ArrowRightIcon />
                        </SubmitButton>
                    </Bar.End>
                </Bar>
            </Form>
        </AppContainer>
    );
}

/**
 * Validates an email.
 * @param email An email.
 * @returns An error string or `undefined` if the email is valid.
 */
function validateEmail(email?: string): string | undefined {
    if (!email) return 'The email is required.';
    if (!isEmail(email)) return 'The email provided is not valid.';
    return undefined;
}
