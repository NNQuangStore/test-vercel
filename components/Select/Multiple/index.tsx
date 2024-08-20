'use client';
import { Form } from 'antd';
import { Rule } from 'antd/es/form';
import React, { useMemo } from 'react';
import { ErrorText, labelStyle } from '../styles';
import SelectMultipleCustom from './SelectMultipleCustom';
const { Item } = Form;

type Props = {
    name?: any;
    rules?: Rule[];
    required?: boolean;
    requiredMessage?: string;
    error?: string;
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    value?: string[];
    onChange?: (value: string[]) => void;
    options?: { value: string; label: string }[];
    className?: string;
};

const SelectMultiple = ({
    name, rules = [], required, requiredMessage, error, label, placeholder, disabled,
    value, onChange = () => undefined, options = [], className
}: Props) => {

    const _rule = useMemo(() => {
        if (!required) return rules;
        return rules.concat([{ required: true, message: requiredMessage || 'It is required' }])
    }, [rules, required, requiredMessage]);

    if (name) {
        return (
            <Item noStyle shouldUpdate>
                {({ getFieldError }) => {
                    const _error = getFieldError(name);
                    return (
                        <div className={'flex flex-col ' + (className || '')}>
                            {label && (
                                <p className={labelStyle}>
                                    {label}
                                    {required && <span className='text-error-1 text-sm font-semibold'>*</span>}
                                </p>
                            )}
                            <div className="flex items-center w-full relative">
                                <Item name={name} rules={_rule} noStyle>
                                    <SelectMultipleCustom
                                        options={options}
                                        disabled={disabled}
                                        error={error}
                                        value={value}
                                        onChange={onChange}
                                        placeholder={placeholder}
                                    />
                                </Item>
                            </div>
                            {!!_error?.length && (
                                <div className="flex flex-col gap-1">
                                    {_error.map(o => <ErrorText key={o} msg={o} />)}
                                </div>
                            )}
                        </div>
                    );
                }}
            </Item>
        );
    }

    return (
        <div className={'flex flex-col ' + (className || '')}>
            {label && (
                <p className={labelStyle}>
                    {label}
                    {required && <span className='text-error-1 text-sm font-semibold'>*</span>}
                </p>
            )}
            <div className="flex items-center w-full relative">
                <SelectMultipleCustom
                    options={options}
                    disabled={disabled}
                    error={error}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                />
            </div>
            {error && <ErrorText msg={error} />}
        </div>
    );
};

export default SelectMultiple;
