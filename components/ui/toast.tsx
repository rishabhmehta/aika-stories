'use client';

import React from 'react';
import { toast as sonnerToast } from 'sonner';
import { IoCloseOutline } from 'react-icons/io5';
import { RiVerifiedBadgeFill } from 'react-icons/ri';
import { HiExclamation } from 'react-icons/hi';
import { HiXCircle } from 'react-icons/hi';

// Define ToastProps
interface ToastProps {
  id?: string | number;
  title: string;
  description: string;
  type: 'success' | 'failed' | 'draft';
  button?: {
    label: string;
    onClick: () => void;
  };
}

export const toast = {
  base: ({ title, description, type, button }: Omit<ToastProps, 'id'>) => {
    return sonnerToast.custom((id: string | number | undefined) => (
      <Toast
        id={id}
        title={title}
        description={description}
        type={type}
        button={button}
      />
    ));
  },
  success: (title: string, description: string = '') => {
    toast.base({ title, description, type: 'success' });
  },
  failed: (title: string, description: string = '') => {
    toast.base({ title, description, type: 'failed' });
  },
  draft: (title: string, description: string = '') => {
    toast.base({ title, description, type: 'draft' });
  },
};

/** Toast UI */
function Toast({ id, title, description, type }: ToastProps) {
  const className = {
    success: {
      container: 'bg-toast-success border-toast-success',
      icon: 'text-success',
    },
    failed: {
      container: 'bg-toast-failed border-toast-failed',
      icon: 'text-failed',
    },
    draft: {
      container: 'bg-toast-draft border-toast-draft',
      icon: 'text-draft',
    },
  };

  return (
    <div
      className={`flex max-h-20 w-[364px] gap-2 overflow-scroll rounded-lg border p-4 ${className[type].container}`}
    >
      {type === 'success' && (
        <RiVerifiedBadgeFill className={`size-5 ${className[type].icon}`} />
      )}
      {type === 'draft' && (
        <HiExclamation className={`size-5 ${className[type].icon}`} />
      )}
      {type === 'failed' && (
        <HiXCircle className={`size-5 ${className[type].icon}`} />
      )}

      <div className="flex flex-1 justify-between">
        <div className="w-full space-y-1">
          <p className="text-foreground text-sm font-medium">{title}</p>
          {description && (
            <p className="text-sm text-gray-500">{description}</p>
          )}
        </div>

        <IoCloseOutline
          className="text-grayscale-500 cursor-pointer"
          onClick={() => sonnerToast.dismiss(id)}
        />
      </div>
    </div>
  );
}

/** Headless Example */
export function Headless() {
  return (
    <button
      className="relative flex h-10 flex-shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-4 text-sm font-medium shadow-sm transition-all hover:bg-[#FAFAFA] dark:bg-[#161615] dark:text-white dark:hover:bg-[#1A1A19]"
      onClick={() => {
        toast.success('lol', 'You have full control of styles and JSX!');
      }}
    >
      Render toast
    </button>
  );
}
