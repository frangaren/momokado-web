import { SignUpRequest } from '@momokado/auth/services/sign-up/sign-up-request.dto';
import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { Form } from '@momokado/common/components/forms/form/form';
import { SubmitButton } from '@momokado/common/components/forms/submit-button/submit-button';
import { TextField } from '@momokado/common/components/forms/text-field/text-field';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { ArrowRightIcon, ChevronLeftIcon } from '@radix-ui/react-icons';
import { Button } from '@radix-ui/themes';
import { isEmail } from 'class-validator';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * The props for the recovery view.
 */
export interface RecoveryViewProps {
    /**
     * Event raised when the view is submitted.
     */
    onSubmit?: (data: SignUpRequest) => void | Promise<void>;

    /**
     * The initial email.
     */
    initialEmail?: string;
}

/**
 * The recovery view.
 */
export function RecoveryView({ initialEmail = '', onSubmit }: RecoveryViewProps): React.ReactNode {
    const doSubmit = React.useCallback(
        value =>
            onSubmit?.({
                email: value.email,
                password: value.password,
            }),
        [onSubmit],
    );

    return (
        <AppContainer>
            <TopBar />
            <Form
                title="Password recovery"
                initialValues={{
                    email: initialEmail,
                }}
                validateOnMount
                onSubmit={doSubmit}
            >
                {({ values }) => (
                    <>
                        <TextField
                            name="email"
                            title="Email"
                            description="This is the email you used during sign up. We will send you a mail to make sure that this is your account."
                            validate={validateEmail}
                            type="text"
                        />
                        <Bar>
                            <Bar.Start>
                                <Button
                                    variant="soft"
                                    type="button"
                                    asChild
                                >
                                    <Link
                                        to="/sign-in"
                                        state={{ email: values.email }}
                                    >
                                        <ChevronLeftIcon /> Back to sign in
                                    </Link>
                                </Button>
                            </Bar.Start>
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
 * Validates an email.
 * @param email An email.
 * @returns An error string or `undefined` if the email is valid.
 */
function validateEmail(email?: string): string | undefined {
    if (!email) return 'The email is required.';
    if (!isEmail(email)) return 'The email provided is not valid.';
    return undefined;
}
