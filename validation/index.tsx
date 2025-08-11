import { ValidationFn } from '@/contexts/form-context';
import { formatName } from '@/utils/format-name';

export const calculateAge = (birthDate: Date): number => {
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDifference = today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

export const isNotEmpty = (fieldName: string): ValidationFn => {
  return (value) => {
    if (!value || (typeof value === 'string' && value.trim().length === 0)) {
      return `${formatName(fieldName)} is required`;
    }
    return undefined;
  };
};

export const isString = (): ValidationFn => {
  return (value) => {
    if (!value) return undefined;
    return /^[a-zA-Z ]+$/.test(String(value))
      ? undefined
      : 'Only alphabetic characters are allowed';
  };
};

export const isNumber = (): ValidationFn => {
  return (value) => {
    if (!value) return undefined;
    return /^[0-9]+$/.test(String(value))
      ? undefined
      : 'Only numeric characters are allowed';
  };
};

export const minLength = (min: number, message?: string): ValidationFn => {
  return (value) => {
    if (!value) return undefined;
    return String(value).length >= min
      ? undefined
      : message || `Must be at least ${min} characters`;
  };
};

export const maxLength = (max: number, message?: string): ValidationFn => {
  return (value) => {
    if (!value) return undefined;
    return String(value).length <= max
      ? undefined
      : message || `Must not exceed ${max} characters`;
  };
};

export const valueRange = (
  min: number,
  max: number,
  message?: string,
): ValidationFn => {
  return (value) => {
    if (!value) return undefined;
    const numValue = Number(value);

    if (isNaN(numValue)) {
      return 'Value must be a number';
    }

    if (numValue < min) {
      return message || `Value must be at least ${min}`;
    }

    if (numValue > max) {
      return message || `Value must not exceed ${max}`;
    }

    return undefined;
  };
};

export const isEmail = (message?: string): ValidationFn => {
  return (value) => {
    if (!value) return undefined;
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
      String(value),
    )
      ? undefined
      : message || 'Please enter a valid email address';
  };
};

export const isPhoneNumber = (message?: string): ValidationFn => {
  return (value) => {
    if (!value) return undefined;
    const regex = /^[6-9][0-9]{9}$/;
    return regex.test(String(value))
      ? undefined
      : message || 'Please enter a valid phone number';
  };
};

export const isGenericPhone = (message?: string): ValidationFn => {
  return (value) => {
    if (!value) return undefined;
    const regex = /^[6-9][0-9]{9}$/;
    return regex.test(String(value).replace(/\D/g, ''))
      ? undefined
      : message || 'Please enter a valid phone number';
  };
};

export const compose = (...validators: ValidationFn[]): ValidationFn => {
  return (value, formValues) => {
    for (const validator of validators) {
      const error = validator(value, formValues);
      if (error) {
        return error;
      }
    }
    return undefined;
  };
};

export const nameValidator = compose(
  isNotEmpty('Name'),
  isString(),
  minLength(3, 'Name must be at least 3 characters'),
  maxLength(100, 'Name must not exceed 100 characters'),
);

export const emailValidator = compose(isNotEmpty('Email'), isEmail());

export const phoneValidator = compose(
  isNotEmpty('Phone number'),
  isGenericPhone(),
);

export const createRangeValidator = (
  min: number,
  max: number,
  isCurrency = false,
): ValidationFn => {
  return (value) => {
    if (!value) return 'This field is required';

    let processedValue = String(value);
    if (isCurrency) {
      processedValue = processedValue.replace(/[^0-9.]/g, '');
    }

    const numValue = Number(processedValue);
    if (isNaN(numValue)) {
      return 'Please enter a valid number';
    }

    if (numValue < min) {
      return `Value must be at least ${min}`;
    }

    if (numValue > max) {
      return `Value must not exceed ${max}`;
    }

    return undefined;
  };
};

export const passwordValidator = compose(
  isNotEmpty('Password'),
  minLength(8, 'Password must be at least 8 characters'),
  (value) => {
    const hasUppercase = /[A-Z]/.test(String(value));
    if (!hasUppercase)
      return 'Password must contain at least one uppercase letter';

    const hasLowercase = /[a-z]/.test(String(value));
    if (!hasLowercase)
      return 'Password must contain at least one lowercase letter';

    const hasNumber = /[0-9]/.test(String(value));
    if (!hasNumber) return 'Password must contain at least one number';

    const hasSpecial = /[^A-Za-z0-9]/.test(String(value));
    if (!hasSpecial)
      return 'Password must contain at least one special character';

    return undefined;
  },
);

export const confirmPasswordValidator = (
  passwordField: string,
): ValidationFn => {
  return (value, formValues) => {
    if (!formValues) return undefined;
    const password = formValues[passwordField];

    if (!value) return 'Please confirm your password';

    return value === password ? undefined : 'Passwords do not match';
  };
};
