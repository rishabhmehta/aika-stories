'use client';

import { formatName } from '@/utils/format-name';
import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
  useRef,
  useMemo,
  useCallback,
} from 'react';

// Fix this type later for better extensibility in a separate library
export type BaseFormData = Record<string, unknown>;

type FormValues = BaseFormData;

export type FieldValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | Date
  | string[];

export interface RegisteredField<V = unknown> {
  name: string;
  value: V;
  onChange: (value: V) => void;
  onBlur: () => void;
  error: string | undefined;
  touched: boolean;
}

interface FormContextState<T extends FormValues> {
  values: T;
  errors: Record<string, string | undefined>;
  touched: Record<string, boolean>;
  isDirty: boolean;
  isSubmitting: boolean;
  isValid: boolean;
}

export type ValidationFn<V = unknown> = (
  value: V,
  formValues?: FormValues,
) => string | undefined;

export interface FieldConfig<V = unknown> {
  name: string;
  initialValue: V;
  validate?: ValidationFn<V>;
  required?: boolean;
  dependsOn?: string[];
}

interface FormContextActions<T extends FormValues> {
  register: <V>(fieldConfig: FieldConfig<V>) => RegisteredField<V>;
  setValue: <V>(name: string, value: V, shouldValidate?: boolean) => void;
  setValues: (values: Partial<T>, shouldValidate?: boolean) => void;
  setError: (name: string, error: string | undefined) => void;
  setTouched: (name: string, isTouched: boolean) => void;
  validateField: (name: string) => string | undefined;
  validateForm: () => boolean;
  handleSubmit: (
    onSubmit: (values: T) => Promise<void> | void,
  ) => (e?: React.FormEvent) => Promise<void>;
  submitForm: (
    onSubmit: (values: T) => Promise<void> | void,
  ) => Promise<boolean>;
  reset: () => void;
}

type FormContextType<T extends FormValues> = FormContextState<T> &
  FormContextActions<T>;

const FormContext = createContext<FormContextType<FormValues> | undefined>(
  undefined,
);

interface FormProviderProps<T extends FormValues> {
  children: ReactNode;
  onSubmit?: (values: T) => Promise<void> | void;
  defaultValues?: Partial<T>;
}

export function FormProvider<T extends FormValues = FormValues>({
  children,
  defaultValues = {} as Partial<T>,
  onSubmit,
}: FormProviderProps<T>) {
  const [formState, setFormState] = useState<FormContextState<T>>({
    values: { ...defaultValues } as T,
    errors: {},
    touched: {},
    isDirty: false,
    isSubmitting: false,
    isValid: true,
  });

  const validationFnsRef = useRef<Record<string, ValidationFn<unknown>>>({});
  const dependenciesRef = useRef<Record<string, string[]>>({});
  const initialValuesRef = useRef<Record<string, unknown>>({
    ...defaultValues,
  });

  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      values: { ...defaultValues } as T,
    }));
  }, [defaultValues]);

  const register = useCallback(
    <V,>(fieldConfig: FieldConfig<V>): RegisteredField<V> => {
      const { name, initialValue, validate, required, dependsOn } = fieldConfig;

      if (!(name in initialValuesRef.current)) {
        initialValuesRef.current[name] = initialValue;

        setFormState((prev) => {
          if (!(name in prev.values)) {
            return {
              ...prev,
              values: {
                ...prev.values,
                [name]: initialValue,
              } as T,
            };
          }
          return prev;
        });
      }

      if (validate || required) {
        const validationFunction: ValidationFn<unknown> = (
          value,
          formValues,
        ) => {
          if (
            required &&
            (value === undefined || value === null || value === '')
          ) {
            return `${formatName(name)} is required`;
          }

          if (validate) {
            return validate(value as V, formValues);
          }

          return undefined;
        };

        validationFnsRef.current[name] = validationFunction;
      }

      if (dependsOn && dependsOn.length > 0) {
        dependenciesRef.current[name] = dependsOn;
      }

      const value =
        name in formState.values ? (formState.values[name] as V) : initialValue;

      return {
        name,
        value,
        onChange: (newValue: V) => setValue(name, newValue, false), // Don't validate on change
        onBlur: () => setTouched(name, true),
        error: formState.errors[name],
        touched: !!formState.touched[name],
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [formState.values, formState.errors, formState.touched],
  );

  const setValue = useCallback(
    <V,>(name: string, value: V, shouldValidate = false) => {
      // Default to false
      setFormState((prev) => {
        const newValues = { ...prev.values, [name]: value } as T;

        const fieldsToValidate = new Set([name]);

        Object.entries(dependenciesRef.current).forEach(([fieldName, deps]) => {
          if (deps.includes(name)) {
            fieldsToValidate.add(fieldName);
          }
        });

        const newErrors = { ...prev.errors };
        if (shouldValidate) {
          fieldsToValidate.forEach((fieldName) => {
            if (validationFnsRef.current[fieldName]) {
              newErrors[fieldName] = validationFnsRef.current[fieldName](
                fieldName === name ? value : newValues[fieldName],
                newValues,
              );
            }
          });
        }

        const isValid = Object.values(newErrors).every((error) => !error);

        return {
          ...prev,
          values: newValues,
          errors: newErrors,
          isDirty: true,
          isValid,
        };
      });
    },
    [],
  );

  const setValues = useCallback(
    (values: Partial<T>, shouldValidate = false) => {
      // Default to false
      setFormState((prev) => {
        const newValues = { ...prev.values, ...values } as T;

        const newErrors = { ...prev.errors };
        if (shouldValidate) {
          Object.keys(validationFnsRef.current).forEach((name) => {
            newErrors[name] = validationFnsRef.current[name](
              newValues[name],
              newValues,
            );
          });
        }

        const isValid = Object.values(newErrors).every((error) => !error);

        return {
          ...prev,
          values: newValues,
          errors: newErrors,
          isDirty: true,
          isValid,
        };
      });
    },
    [],
  );

  const setError = useCallback((name: string, error: string | undefined) => {
    setFormState((prev) => {
      const newErrors = { ...prev.errors, [name]: error };
      const isValid = Object.values(newErrors).every((err) => !err);

      return {
        ...prev,
        errors: newErrors,
        isValid,
      };
    });
  }, []);

  const setTouched = useCallback(
    (name: string, isTouched: boolean) => {
      setFormState((prev) => ({
        ...prev,
        touched: { ...prev.touched, [name]: isTouched },
      }));

      if (isTouched && validationFnsRef.current[name]) {
        const error = validationFnsRef.current[name](
          formState.values[name],
          formState.values,
        );
        setError(name, error);
      }
    },
    [formState.values, setError],
  );

  const validateField = useCallback(
    (name: string): string | undefined => {
      if (validationFnsRef.current[name]) {
        const error = validationFnsRef.current[name](
          formState.values[name],
          formState.values,
        );
        setError(name, error);
        return error;
      }
      return undefined;
    },
    [formState.values, setError],
  );

  const validateForm = useCallback((): boolean => {
    const newErrors: Record<string, string | undefined> = {};

    Object.keys(validationFnsRef.current).forEach((name) => {
      newErrors[name] = validationFnsRef.current[name](
        formState.values[name],
        formState.values,
      );
    });

    const isValid = Object.values(newErrors).every((error) => !error);

    setFormState((prev) => ({
      ...prev,
      errors: newErrors,
      isValid,
    }));

    return isValid;
  }, [formState.values]);

  // New helper function to mark all fields as touched
  const markAllFieldsAsTouched = useCallback(() => {
    const allTouched: Record<string, boolean> = {};
    Object.keys(formState.values).forEach((name) => {
      allTouched[name] = true;
    });

    setFormState((prev) => ({
      ...prev,
      touched: allTouched,
    }));
  }, [formState.values]);

  // Modified to be more flexible with optional event parameter
  const handleSubmit = useCallback(
    (submitFn: (values: T) => Promise<void> | void) => {
      return async (e?: React.FormEvent) => {
        // If there's an event, prevent default behavior
        if (e) {
          e.preventDefault();
        }

        // Mark all fields as touched to show validation errors
        markAllFieldsAsTouched();

        setFormState((prev) => ({
          ...prev,
          isSubmitting: true,
        }));

        const isValid = validateForm();

        if (isValid) {
          try {
            await submitFn(formState.values);
            if (onSubmit) {
              await onSubmit(formState.values);
            }
          } catch (error) {
            console.error('Form submission error:', error);
          }
        }

        setFormState((prev) => ({
          ...prev,
          isSubmitting: false,
        }));

        return isValid;
      };
    },
    [formState.values, validateForm, onSubmit, markAllFieldsAsTouched],
  );

  const submitForm = useCallback(
    async (submitFn: (values: T) => Promise<void> | void): Promise<boolean> => {
      return await handleSubmit(submitFn)();
    },
    [handleSubmit],
  );

  const reset = useCallback(() => {
    setFormState({
      values: { ...initialValuesRef.current } as T,
      errors: {},
      touched: {},
      isDirty: false,
      isSubmitting: false,
      isValid: true,
    });
  }, []);

  const contextValue = useMemo(
    () => ({
      ...formState,
      register,
      setValue,
      setValues,
      setError,
      setTouched,
      validateField,
      validateForm,
      handleSubmit,
      submitForm,
      reset,
    }),
    [
      formState,
      register,
      setValue,
      setValues,
      setError,
      setTouched,
      validateField,
      validateForm,
      handleSubmit,
      submitForm,
      reset,
    ],
  ) as unknown as FormContextType<FormValues>;

  return (
    <FormContext.Provider value={contextValue}>{children}</FormContext.Provider>
  );
}

export function useForm<T extends FormValues = FormValues>() {
  const context = useContext(FormContext);

  if (context === undefined) {
    throw new Error('useForm must be used within a FormProvider');
  }

  return context as FormContextType<T>;
}

// Refactor it later this entire context to a library for better handling
export function useCreateForm<T extends FormValues = FormValues>(
  defaultValues: Partial<T> = {} as Partial<T>,
) {
  const [values, setValues] = useState<T>({ ...defaultValues } as T);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isDirty, setIsDirty] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isValid, setIsValid] = useState(true);

  const validationFnsRef = useRef<Record<string, ValidationFn<unknown>>>({});
  const dependenciesRef = useRef<Record<string, string[]>>({});
  const initialValuesRef = useRef<Record<string, unknown>>({
    ...defaultValues,
  });

  const register = <V,>(fieldConfig: FieldConfig<V>): RegisteredField<V> => {
    const { name, initialValue, validate, required, dependsOn } = fieldConfig;

    if (!(name in initialValuesRef.current)) {
      initialValuesRef.current[name] = initialValue;

      setValues((prev) => {
        if (!(name in prev)) {
          return { ...prev, [name]: initialValue } as T;
        }
        return prev;
      });
    }

    if (validate || required) {
      const validationFunction: ValidationFn<unknown> = (value, formValues) => {
        if (
          required &&
          (value === undefined || value === null || value === '')
        ) {
          return `${formatName(name)} is required`;
        }

        if (validate) {
          return validate(value as V, formValues);
        }

        return undefined;
      };

      validationFnsRef.current[name] = validationFunction;
    }

    if (dependsOn && dependsOn.length > 0) {
      dependenciesRef.current[name] = dependsOn;
    }

    const value = name in values ? (values[name] as V) : initialValue;

    return {
      name,
      value,
      onChange: (newValue: V) => setValue(name, newValue, false), // Don't validate on change
      onBlur: () => setFieldTouched(name, true),
      error: errors[name],
      touched: !!touched[name],
    };
  };

  const setValue = <V,>(name: string, value: V, shouldValidate = false) => {
    // Default to false
    setValues((prev) => ({ ...prev, [name]: value }) as T);
    setIsDirty(true);

    if (shouldValidate) {
      const newValues = { ...values, [name]: value };

      const fieldsToValidate = new Set([name]);
      Object.entries(dependenciesRef.current).forEach(([fieldName, deps]) => {
        if (deps.includes(name)) {
          fieldsToValidate.add(fieldName);
        }
      });

      const newErrors = { ...errors };
      fieldsToValidate.forEach((fieldName) => {
        if (validationFnsRef.current[fieldName]) {
          newErrors[fieldName] = validationFnsRef.current[fieldName](
            fieldName === name ? value : newValues[fieldName],
            newValues,
          );
        }
      });

      setErrors(newErrors);
      setIsValid(Object.values(newErrors).every((error) => !error));
    }
  };

  const setFieldTouched = (name: string, isTouched: boolean) => {
    setTouched((prev) => ({ ...prev, [name]: isTouched }));

    if (isTouched && validationFnsRef.current[name]) {
      const error = validationFnsRef.current[name](values[name], values);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const validateField = (name: string): string | undefined => {
    if (validationFnsRef.current[name]) {
      const error = validationFnsRef.current[name](values[name], values);
      setErrors((prev) => ({ ...prev, [name]: error }));
      return error;
    }
    return undefined;
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string | undefined> = {};

    Object.keys(validationFnsRef.current).forEach((name) => {
      newErrors[name] = validationFnsRef.current[name](values[name], values);
    });

    const formIsValid = Object.values(newErrors).every((error) => !error);

    setErrors(newErrors);
    setIsValid(formIsValid);

    return formIsValid;
  };

  const markAllFieldsAsTouched = () => {
    const allTouched: Record<string, boolean> = {};
    Object.keys(values).forEach((name) => {
      allTouched[name] = true;
    });

    setTouched(allTouched);
  };

  const handleSubmit = (submitFn: (values: T) => Promise<void> | void) => {
    return async (e?: React.FormEvent) => {
      if (e) {
        e.preventDefault();
      }

      markAllFieldsAsTouched();
      setIsSubmitting(true);

      const isFormValid = validateForm();

      if (isFormValid) {
        try {
          await submitFn(values);
        } catch (error) {
          console.error('Form submission error:', error);
        }
      }

      setIsSubmitting(false);
      return isFormValid;
    };
  };

  const submitForm = async (
    submitFn: (values: T) => Promise<void> | void,
  ): Promise<boolean> => {
    return await handleSubmit(submitFn)();
  };

  const reset = () => {
    setValues({ ...initialValuesRef.current } as T);
    setErrors({});
    setTouched({});
    setIsDirty(false);
    setIsSubmitting(false);
    setIsValid(true);
  };

  return {
    values,
    errors,
    touched,
    isDirty,
    isSubmitting,
    isValid,

    register,
    setValue,
    setFieldTouched,
    validateField,
    validateForm,
    handleSubmit,
    submitForm,
    reset,

    setValues: (newValues: Partial<T>, shouldValidate = false) => {
      setValues((prev) => ({ ...prev, ...newValues }));
      setIsDirty(true);

      if (shouldValidate) {
        const updatedValues = { ...values, ...newValues };
        const newErrors = { ...errors };

        Object.keys(validationFnsRef.current).forEach((name) => {
          newErrors[name] = validationFnsRef.current[name](
            updatedValues[name],
            updatedValues,
          );
        });

        setErrors(newErrors);
        setIsValid(Object.values(newErrors).every((error) => !error));
      }
    },

    setError: (name: string, error: string | undefined) => {
      setErrors((prev) => ({ ...prev, [name]: error }));
      setIsValid(() =>
        Object.values({ ...errors, [name]: error }).every((err) => !err),
      );
    },
  };
}
