import Stack from './stack';
import React from 'react';

interface FieldContainerProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const FieldContainer: React.FC<FieldContainerProps> = ({
  children,
  title,
  className = '',
}) => {
  return (
    <div className="border-greyscale-100 rounded-2xl border p-6">
      <Stack className={className}>
        {title && (
          <h1 className="border-greyscale-100 text-primary-600 rounded-none border-b pb-2 font-semibold">
            {title}
          </h1>
        )}
        {children}
      </Stack>
    </div>
  );
};

export default FieldContainer;
