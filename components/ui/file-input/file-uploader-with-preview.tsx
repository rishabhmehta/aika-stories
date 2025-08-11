'use client';

import { useEffect, useRef, useState } from 'react';
import {
  FileUploader,
  FileUploaderContent,
  FileUploaderItem,
  FileInput,
} from '@/components/ui/file-input/file-upload';
import { ImagePlus, FileImage } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PreviewFile from '@/components/ui/file-input/media-file-preview';
import ProgressBar from './progress-bar';

interface FileUploaderWithPreviewProps {
  maxSizeInMB?: number;
  maxNumOfFilesUpload?: number;
  multipleFilesUploadOnce?: boolean;
  acceptedFiles?: Record<string, string[]>;
  subText?: string;
  onUpload?: (files: File[]) => Promise<string[]>;
  onRemoveFile?: () => void;
}

const FileUploaderWithPreview: React.FC<FileUploaderWithPreviewProps> = ({
  maxSizeInMB = 10,
  maxNumOfFilesUpload = 1,
  multipleFilesUploadOnce = true,
  acceptedFiles = {
    'image/*': ['.jpg', '.jpeg', '.png', '.gif'],
    'video/*': ['.mp4', '.mov', '.avi', '.mkv'],
  },
  subText = 'It can be a video or image file in JPG, PNG, MP4, AVI format, file size no more than 10MB',
  onUpload,
  onRemoveFile,
}) => {
  const [files, setFiles] = useState<File[]>([]);
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  // const [uploadedUrls, setUploadedUrls] = useState<string[]>([]);
  const prevFilesLength = useRef(files.length);

  const dropZoneConfig = {
    maxFiles: maxNumOfFilesUpload,
    maxSize: 1024 * 1024 * maxSizeInMB,
    multiple: multipleFilesUploadOnce,
    accept: acceptedFiles,
  };

  useEffect(() => {
    if (files.length > prevFilesLength.current) {
      setUploadProgress(0);
      {
        onUpload?.(files)
          .then(() => {
            // .then((urls) => {
            // setUploadedUrls(urls);
            setUploadProgress(100);
          })
          .catch((error) => {
            console.error('Upload failed:', error);
          });
      }
    }
    if (files.length === 0) {
      setUploadProgress(0);
    }
    prevFilesLength.current = files.length;
  }, [files, onUpload]);

  return (
    <div className="mx-auto w-full">
      <FileUploader
        value={files}
        onValueChange={setFiles}
        dropzoneOptions={dropZoneConfig}
        onRemoveFile={onRemoveFile}
        className="bg-background relative"
      >
        <FileInput className="border-greyscale-300 rounded-2xl border border-dashed p-2 py-8 outline-1 outline-white outline-dashed">
          <div className="flex w-full items-center justify-center gap-6">
            <ImagePlus color="#FF4E36" size={24} />
            <div className="w-[80%] font-medium">
              <p className="text-medium dark:text-greyscale-400 mb-1 text-neutral-300">
                <span>Select a file or drag and drop here</span>
              </p>
              <p className="text-small text-greyscale-500 dark:text-greyscale-400">
                {subText}
              </p>
            </div>
            <Button
              onClick={(e) => e.preventDefault()}
              variant="outline"
              className="w-fit"
            >
              Browse
            </Button>
          </div>
        </FileInput>

        <FileUploaderContent>
          {files.map((file, i) => (
            <FileUploaderItem
              key={i}
              index={i}
              className="flex align-baseline"
              uploadProgress={uploadProgress} // ✅ Fix: Ensure uploadProgress is passed
            >
              <FileImage color="#FF4E36" size={16} />
              <span className="text-small pr-6">{file.name}</span>
              <button
                className="text-small text-primary-500"
                onClick={(e) => {
                  e.preventDefault();
                  setPreviewFile(null); // Reset first
                  setTimeout(() => setPreviewFile(file), 0); // Then update state
                }}
              >
                Preview
              </button>

              <span className="text-tiny text-greyscale-500 absolute right-2 pr-6">
                {file.size < 1024
                  ? `${file.size} B`
                  : file.size < 1024 * 1024
                    ? `${(file.size / 1024).toFixed(2)} KB`
                    : `${(file.size / (1024 * 1024)).toFixed(2)} MB`}
              </span>
            </FileUploaderItem>
          ))}
          {uploadProgress > 0 && <ProgressBar progress={uploadProgress} />}
          {previewFile && <PreviewFile file={previewFile} />}
        </FileUploaderContent>
      </FileUploader>
    </div>
  );
};

export default FileUploaderWithPreview;
