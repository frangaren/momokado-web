import { SignUpRequest } from '@momokado/auth/services/sign-up/sign-up-request.dto';
import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { Form } from '@momokado/common/components/forms/form/form';
import { SubmitButton } from '@momokado/common/components/forms/submit-button/submit-button';
import { TextField } from '@momokado/common/components/forms/text-field/text-field';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { ArrowRightIcon, HomeIcon } from '@radix-ui/react-icons';
import { Button } from '@radix-ui/themes';
import { isEmail, isStrongPassword } from 'class-validator';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * The props for the sign up view.
 */
export interface SignUpViewProps {
    /**
     * Event raised when the view is submitted.
     */
    onSubmit?: (data: SignUpRequest) => void | Promise<void>;
}

/**
 * The sign up view.
 */
export function SignUpView({ onSubmit }: SignUpViewProps): React.ReactNode {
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
                title="Sign up"
                initialValues={{
                    email: '',
                    password: '',
                    repeatPassword: '',
                }}
                validateOnMount
                onSubmit={doSubmit}
            >
                {({ values }) => (
                    <>
                        <TextField
                            name="email"
                            title="Email"
                            description="This is the email you will use to log into your account. We will only contact you for important purposes such as recovering your password."
                            validate={validateEmail}
                            type="text"
                        />
                        <TextField
                            name="password"
                            title="Password"
                            description="Choose a strong password with at least 8 characters. Combine lowercase letters, uppercase letters, numbers and symbols. The safety of your account depends on it!"
                            validate={validatePassword}
                            type="password"
                        />
                        <TextField
                            name="repeatPassword"
                            title="Repeat the password"
                            description="This is just to be sure that your password is what you expect."
                            validate={repeatPassword => validateRepeatPassword(repeatPassword, values.password)}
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

/*
<Heading mt="4">Sign up</Heading>
                <Formik
                    initialValues={{
                        email: '',
                        password: '',
                        repeatPassword: '',
                    }}
                    isInitialValid={false}
                    onSubmit={doSubmit}
                >
                    {({ errors, touched, values, isValid }) => (
                        <Form>
                            <Flex
                                direction="column"
                                mb="5"
                            >
                                <Text
                                    as="label"
                                    htmlFor="email"
                                    weight="medium"
                                >
                                    Email
                                </Text>
                                <Text
                                    size="1"
                                    color="gray"
                                    mb="2"
                                >
                                    This is the email you will use to log into your account. We will only contact you
                                    for important purposes such as recovering your password.
                                </Text>
                                <Field
                                    id="email"
                                    name="email"
                                    as={TextFieldInput}
                                    validate={validateEmail}
                                    type="text"
                                />
                                {errors.email && touched.email && (
                                    <Text
                                        size="1"
                                        color="red"
                                        mt="2"
                                    >
                                        {errors.email}
                                    </Text>
                                )}
                            </Flex>
                            <Flex
                                direction="column"
                                mb="5"
                            >
                                <Text
                                    as="label"
                                    htmlFor="password"
                                    weight="medium"
                                >
                                    Password
                                </Text>
                                <Text
                                    size="1"
                                    color="gray"
                                    mb="2"
                                >
                                    Choose a strong password with at least 8 characters. Combine lower case letters,
                                    upper case letters, numbers and symbols. The safety of your account depends on it!
                                </Text>
                                <Field
                                    id="password"
                                    name="password"
                                    as={TextFieldInput}
                                    validate={validatePassword}
                                    type="password"
                                />
                                {errors.password && touched.password && (
                                    <Text
                                        size="1"
                                        color="red"
                                        mt="2"
                                    >
                                        {errors.password}
                                    </Text>
                                )}
                            </Flex>
                            <Flex
                                direction="column"
                                gap="1"
                                mb="5"
                            >
                                <Text
                                    as="label"
                                    htmlFor="repeatPassword"
                                    weight="medium"
                                >
                                    Repeat the password
                                </Text>
                                <Text
                                    size="1"
                                    color="gray"
                                    mb="2"
                                >
                                    This is just to be sure that your password is what you expect.
                                </Text>
                                <Field
                                    id="repeatPassword"
                                    name="repeatPassword"
                                    as={TextFieldInput}
                                    validate={repeatPassword => validateRepeatPassword(repeatPassword, values.password)}
                                    type="password"
                                />
                                {errors.repeatPassword && touched.repeatPassword && (
                                    <Text
                                        size="1"
                                        color="red"
                                        mt="2"
                                    >
                                        {errors.repeatPassword}
                                    </Text>
                                )}
                            </Flex>
                            <Flex
                                direction="row"
                                justify="end"
                            >
                                <Button
                                    type="submit"
                                    disabled={!isValid}
                                >
                                    Continue
                                    <ArrowRightIcon />
                                </Button>
                            </Flex>
                        </Form>
                    )}
                </Formik>
*/
