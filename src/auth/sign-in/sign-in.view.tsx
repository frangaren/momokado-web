import { SignInRequest } from '@momokado/auth/services/sign-in/sign-in-request.dto';
import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { Form } from '@momokado/common/components/forms/form/form';
import { SubmitButton } from '@momokado/common/components/forms/submit-button/submit-button';
import { TextField } from '@momokado/common/components/forms/text-field/text-field';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { HomeIcon, LockOpen2Icon } from '@radix-ui/react-icons';
import { Button, Link, Text } from '@radix-ui/themes';
import { isEmail } from 'class-validator';
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

/**
 * The props for the sign in view.
 */
export interface SignInViewProps {
    /**
     * Event raised when the view is submitted.
     */
    onSubmit?: (data: SignInRequest) => void | Promise<void>;

    /**
     * Has there been some error during sign in?
     */
    isError?: boolean;

    /**
     * The initial email.
     */
    initialEmail?: string;
}

/**
 * The sign in view.
 */
export function SignInView({ onSubmit, isError, initialEmail = '' }: SignInViewProps): React.ReactNode {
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
                title="Sign in"
                initialValues={{
                    email: initialEmail,
                    password: '',
                }}
                validateOnMount
                onSubmit={doSubmit}
            >
                {({ values }) => (
                    <>
                        <TextField
                            name="email"
                            title="Email"
                            validate={validateEmail}
                            type="text"
                        />
                        <TextField
                            name="password"
                            title="Password"
                            type="password"
                        />
                        <Text>
                            Did you forget your password?{' '}
                            <Link asChild>
                                <RouterLink
                                    to="/recovery"
                                    state={{ email: values.email }}
                                >
                                    Recover it here
                                </RouterLink>
                            </Link>
                            .
                        </Text>
                        {isError && (
                            <Text
                                size="1"
                                color="red"
                            >
                                The email or password provided is incorrect.
                            </Text>
                        )}
                        <Bar>
                            <Bar.Start>
                                <Button
                                    variant="soft"
                                    type="button"
                                    asChild
                                >
                                    <RouterLink to="/">
                                        <HomeIcon /> Back to home
                                    </RouterLink>
                                </Button>
                            </Bar.Start>
                            <Bar.End>
                                <SubmitButton>
                                    <LockOpen2Icon />
                                    Sign in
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
