import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { Form } from '@momokado/common/components/forms/form/form';
import { SubmitButton } from '@momokado/common/components/forms/submit-button/submit-button';
import { TextField } from '@momokado/common/components/forms/text-field/text-field';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { ArrowRightIcon } from '@radix-ui/react-icons';
import { isStrongPassword } from 'class-validator';
import React from 'react';

/**
 * The props for the recovery change password view.
 */
export interface RecoveryChangePasswordViewProps {
    /**
     * Event raised when the view is submitted.
     */
    onSubmit?: (data: { password: string }) => void | Promise<void>;
}

/**
 * The recovery change password view.
 */
export function RecoveryChangePasswordView({ onSubmit }: RecoveryChangePasswordViewProps): React.ReactNode {
    const doSubmit = React.useCallback(
        value =>
            onSubmit?.({
                password: value.password,
            }),
        [onSubmit],
    );

    return (
        <AppContainer>
            <TopBar />
            <Form
                title="Set a new password"
                initialValues={{
                    password: '',
                    repeatPassword: '',
                }}
                validateOnMount
                onSubmit={doSubmit}
            >
                {({ values }) => (
                    <>
                        <TextField
                            name="password"
                            title="New password"
                            description="Choose a strong password with at least 8 characters. Combine lowercase letters, uppercase letters, numbers and symbols. The safety of your account depends on it!"
                            validate={validatePassword}
                            type="password"
                        />
                        <TextField
                            name="repeatPassword"
                            title="Repeat the new password"
                            description="This is just to be sure that your password is what you expect."
                            validate={repeatPassword => validateRepeatPassword(repeatPassword, values.password)}
                            type="password"
                        />
                        <Bar>
                            <Bar.End>
                                <SubmitButton>
                                    Continue <ArrowRightIcon />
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
