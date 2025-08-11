// Need to configure as per the project's theme. DO NOT USE IT AS IT IS.
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      color: [
        'primary-200',
        'primary-300',
        'primary-400',
        'primary-500',
        'primary-600',
        'secondary-100',
        'secondary-300',
        'secondary-400',
        'secondary-500',
        'secondary-600',
        'neutral-100',
        'neutral-200',
        'neutral-300',
        'neutral-300-hover',
        'greyscale-100',
        'greyscale-200',
        'greyscale-300',
        'greyscale-400',
        'greyscale-500',
        'greyscale-600',
        'greyscale-700',
        'greyscale-800',
        'greyscale-900',
        'state-success',
        'state-success-overlay',
        'state-danger',
        'state-danger-overlay',
        'state-warning',
      ],
      text: ['tiny', 'small', 'medium', 'regular', 'large'],
    },
  },
});

export default twMerge;
