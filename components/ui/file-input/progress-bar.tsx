import React from 'react';

interface ProgressBarProps {
  progress: number; // Value from 0 to 100
}

const ProgressBar: React.FC<ProgressBarProps> = ({ progress }) => {
  return (
    <div className="mx-4 mt-2 h-1 w-[96%] rounded bg-gray-300">
      <div
        className="bg-primary-500 h-1 rounded"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
};

export default ProgressBar;
