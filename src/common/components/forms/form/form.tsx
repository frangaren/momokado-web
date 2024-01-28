import { Box, Flex, Heading } from '@radix-ui/themes';
import {
    Formik,
    FormikConfig,
    FormikErrors,
    Form as FormikForm,
    FormikHelpers,
    FormikProps,
    FormikTouched,
    FormikValues,
} from 'formik';
import React from 'react';

/**
 * The props for a form.
 */
export interface FormProps<Values extends FormikValues> extends FormikConfig<Values> {
    /**
     * The title of the form.
     */
    title?: string;

    /**
     * The fields of the form.
     */
    children?: ((props: FormikProps<Values>) => React.ReactNode) | React.ReactNode[] | React.ReactNode | undefined;

    /**
     * Initial values of the form
     */
    initialValues: Values;

    /**
     * Initial status
     */
    initialStatus?: any;

    /** Initial object map of field names to specific error for that field */
    initialErrors?: FormikErrors<Values>;

    /** Initial object map of field names to whether the field has been touched */
    initialTouched?: FormikTouched<Values>;

    /**
     * Reset handler
     */
    onReset?: (values: Values, formikHelpers: FormikHelpers<Values>) => void;

    /**
     * Submission handler
     */
    onSubmit: (values: Values, formikHelpers: FormikHelpers<Values>) => void | Promise<void>;

    /**
     * A Yup Schema or a function that returns a Yup schema
     */
    validationSchema?: any | (() => any);

    /**
     * Validation function. Must return an error object or promise that
     * throws an error object where that object keys map to corresponding value.
     */
    validate?: (values: Values) => undefined | object | Promise<FormikErrors<Values>>;

    /** Tells Formik to validate the form on each input's onChange event */
    validateOnChange?: boolean;

    /** Tells Formik to validate the form on each input's onBlur event */
    validateOnBlur?: boolean;

    /** Tells Formik to validate upon mount */
    validateOnMount?: boolean;

    /** Tell Formik if initial form values are valid or not on first render */
    isInitialValid?: boolean | ((props: object) => boolean);

    /** Should Formik reset the form when new initialValues change */
    enableReinitialize?: boolean;
}

/**
 * A form.
 */
export function Form<Values extends FormikValues>({
    title,
    children,
    ...formikProps
}: FormProps<Values>): React.ReactElement {
    return (
        <Box
            style={{ maxWidth: 'var(--container-1)' }}
            mx="auto"
        >
            <Formik {...formikProps}>
                {context => (
                    <FormikForm>
                        <Flex
                            direction="column"
                            gap="5"
                        >
                            {title && <Heading>{title}</Heading>}
                            {typeof children === 'function' ? children(context) : children}
                        </Flex>
                    </FormikForm>
                )}
            </Formik>
        </Box>
    );
}
