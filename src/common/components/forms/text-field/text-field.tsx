import { Flex, Text, TextFieldInput } from '@radix-ui/themes';
import { Field, FieldAttributes, FieldProps, FieldValidator, useFormikContext } from 'formik';
import React from 'react';

/**
 * The props for a field.
 */
export interface TextFieldProps extends FieldAttributes<any> {
    /**
     * Field title.
     */
    title?: string;

    /**
     * Field description.
     */
    description?: string;

    /**
     * Component to render. Can either be a string e.g. 'select', 'input', or 'textarea', or a component.
     */
    as?: React.ComponentType<FieldProps['field']> | string | React.ComponentType | React.ForwardRefExoticComponent<any>;

    /**
     * Validate a single field value independently
     */
    validate?: FieldValidator;

    /**
     * Used for 'select' and related input types.
     */
    multiple?: boolean;

    /**
     * Field name
     */
    name: string;

    /** HTML input type */
    type?: string;

    /** Field value */
    value?: string;
}

/**
 * A field.
 */
export function TextField({
    title: label,
    description,
    as = TextFieldInput,
    name,
    ...props
}: TextFieldProps): React.ReactNode {
    const { errors, touched } = useFormikContext();
    return (
        <Flex direction="column">
            <Flex
                direction="column"
                mb="2"
                asChild
            >
                <label>
                    {label && (
                        <Text
                            htmlFor={name}
                            weight="medium"
                        >
                            {label}
                        </Text>
                    )}
                    {description && (
                        <Text
                            size="1"
                            color="gray"
                        >
                            {description}
                        </Text>
                    )}
                </label>
            </Flex>
            <Field
                id={name}
                name={name}
                as={as}
                {...props}
            />
            {errors[name] && touched[name] && (
                <Text
                    size="1"
                    color="red"
                    mt="2"
                >
                    {errors[name]}
                </Text>
            )}
        </Flex>
    );
}
