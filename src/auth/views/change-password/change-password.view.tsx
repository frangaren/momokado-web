import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { Form } from '@momokado/common/components/forms/form/form';
import { SubmitButton } from '@momokado/common/components/forms/submit-button/submit-button';
import { TextField } from '@momokado/common/components/forms/text-field/text-field';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { CheckIcon, HomeIcon } from '@radix-ui/react-icons';
import { Button } from '@radix-ui/themes';
import { isStrongPassword } from 'class-validator';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * The props for the change password view.
 */
export interface ChangePasswordViewProps {
    /**
     * Sign out event.
     */
    onSignOut?: () => void;

    /**
     * On submit event.
     */
    onSubmit?: (values: { newPassword: string; password: string }) => void;
}

/**
 * The change password view.
 */
export function ChangePasswordView({ onSignOut, onSubmit }: ChangePasswordViewProps): React.ReactNode {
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
                    currentPassword: '',
                    newPassword: '',
                    repeatNewPassword: '',
                }}
                validateOnMount
                onSubmit={doSubmit}
            >
                {({ values }) => (
                    <>
                        <TextField
                            name="currentPassword"
                            title="Current password"
                            description="We want to confirm that it is really you doing the change!"
                            type="password"
                        />
                        <TextField
                            name="newPassword"
                            title="New password"
                            description="Choose a strong password with at least 8 characters. Combine lowercase letters, uppercase letters, numbers and symbols. The safety of your account depends on it!"
                            validate={validatePassword}
                            type="password"
                        />
                        <TextField
                            name="repeatNewPassword"
                            title="Repeat the new password"
                            description="This is just to be sure that your new password is what you expect."
                            validate={repeatPassword => validateRepeatPassword(repeatPassword, values.newPassword)}
                            type="password"
                        />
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
                                    <CheckIcon /> Save
                                </SubmitButton>
                            </Bar.End>
                        </Bar>
                    </>
                )}
            </Form>
        </AppContainer>
    );
}

/**
 * Validates a password.
 * @param password A password.
 * @returns An error string or `undefined` if the password is valid.
 */
function validatePassword(password?: string): string | undefined {
    if (!password) return 'The password is required.';
    if (password.length < 8) return 'The password is too short.';
    if (!isStrongPassword(password)) return 'The password is not strong enough.';
    return undefined;
}

/**
 * Validates a repeated password.
 * @param repeatPassword The repeated password.
 * @param password The password.
 * @returns An error string or `undefined` if the repeated password is valid.
 */
function validateRepeatPassword(repeatPassword?: string, password?: string): string | undefined {
    if (!password) return 'The repeat password field is required.';
    if (repeatPassword !== password) return 'The passwords do not match.';
    return undefined;
}
