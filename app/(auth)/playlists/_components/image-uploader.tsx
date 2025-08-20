import { useRef } from 'react';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { RxAvatar } from 'react-icons/rx';
import { Button } from '@/components/ui/button';
import { FieldGroup } from '@/components/common/field-group';

export const CoverImageUploader = ({
  coverImagesField,
  isSubmitting,
}: {
  coverImagesField: {
    value: (File | string)[];
    onChange: (value: File[] | (File | string)[]) => void;
    onBlur?: () => void;
    error?: string;
  };
  isSubmitting: boolean;
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      coverImagesField.onChange(files);
    }
  };

  const currentFile = coverImagesField.value?.[0];

  return (
    <FieldGroup>
      <Label className="mb-3 text-sm font-medium text-gray-700">
        Attach Playlist Cover
      </Label>

      <div className="border-dashed-[4,4] flex border-spacing-4 items-center justify-between rounded-lg border-[2px] border-dashed border-gray-200 bg-white p-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className="h-16 w-16">
              {currentFile ? (
                <AvatarImage
                  src={
                    currentFile instanceof File
                      ? URL.createObjectURL(currentFile)
                      : String(currentFile)
                  }
                  alt="Playlist cover preview"
                  className="h-16 w-16 object-cover"
                />
              ) : (
                <RxAvatar className="h-16 w-16 text-gray-400" />
              )}
            </Avatar>
          </div>

          <div className="flex flex-col">
            <h3 className="text-base font-medium text-gray-900">
              Playlist Cover
            </h3>
            <p className="text-sm text-gray-500">JPEG and PNG format</p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleUploadClick}
          disabled={isSubmitting}
          className="cursor-pointer bg-gray-200 px-6 py-2 text-sm font-medium transition-colors hover:bg-gray-300"
        >
          Upload
        </Button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/jpg,image/png"
          onChange={handleFileChange}
          className="hidden"
          disabled={isSubmitting}
        />
      </div>

      {coverImagesField.error && (
        <p className="mt-2 text-xs text-red-500" role="alert">
          {coverImagesField.error}
        </p>
      )}
    </FieldGroup>
  );
};
