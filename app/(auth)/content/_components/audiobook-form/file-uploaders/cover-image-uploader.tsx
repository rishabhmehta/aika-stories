import { RxAvatar } from 'react-icons/rx';
import Image from 'next/image';
import { Avatar } from '@/components/ui/avatar';
import {
  FileInput,
  FileUploader,
  FileUploaderItem,
} from '@/components/ui/file-input/file-upload';

type CoverImageUploaderProps = {
  coverImages: (File | string)[];
  onValueChange: (files: File[]) => void;
  onBlur: () => void;
  disabled?: boolean;
};

export const CoverImageUploader = ({
  coverImages,
  onValueChange,
  onBlur,
  disabled = false,
}: CoverImageUploaderProps) => {
  return (
    <FileUploader
      value={coverImages as File[]}
      onValueChange={onValueChange}
      onBlur={onBlur}
      disabled={disabled}
      dropzoneOptions={{
        maxFiles: 1,
        accept: {
          'image/*': ['.jpg', '.jpeg', '.png'],
        },
        maxSize: 5 * 1024 * 1024,
      }}
      reSelect={true}
    >
      <div className="flex items-center justify-between gap-2 rounded-md border border-dashed p-4">
        <FileInput className="flex items-center gap-6">
          {coverImages.length > 0 ? (
            coverImages.map((file, idx) => (
              <FileUploaderItem
                key={file instanceof File ? file.name : file}
                index={idx}
                uploadProgress={0}
                className="flex items-center gap-2"
              >
                <Avatar>
                  <Image
                    src={
                      file instanceof File ? URL.createObjectURL(file) : file
                    }
                    alt="preview"
                    width={100}
                    height={100}
                    className="size-10"
                  />
                </Avatar>
              </FileUploaderItem>
            ))
          ) : (
            <Avatar>
              <RxAvatar className="size-10" />
            </Avatar>
          )}
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-bold text-black">Audiobook Cover</h2>
            <p className="text-grayscale-500 text-xs font-medium">
              JPG and PNG format
            </p>
          </div>
        </FileInput>
      </div>
    </FileUploader>
  );
};
