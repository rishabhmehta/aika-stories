import { Avatar } from '@/components/ui/avatar';
import { RxAvatar } from 'react-icons/rx';
import {
  FileInput,
  FileUploader,
  FileUploaderItem,
} from '@/components/ui/file-input/file-upload';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useCreateForm } from '@/contexts/form-context';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createCategory } from '@/api/categories';
import { toast } from '@/components/ui/toast';
// import { uploadFile } from '@/api/upload';

export function AddNewCategory({
  className,
  onClose,
}: {
  className?: string;
  onClose: () => void;
}) {
  const { register } = useCreateForm();

  const categoryNameField = register({
    name: 'categoryName',
    initialValue: '',
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Category name is required';
      }
      return undefined;
    },
  });

  const coverImagesField = register({
    name: 'coverImages',
    initialValue: [] as File[],
    required: true,
    validate: (value) => {
      if (value.length === 0) {
        return 'Cover image is required';
      }
      return undefined;
    },
  });

  const queryClient = useQueryClient();

  // const { mutate: uploadImage } = useMutation({
  //   mutationKey: ['category-image'],
  //   mutationFn: uploadFile,
  //   onSuccess: () => {
  //     toast.success('Image uploaded successfully');
  //   },
  //   onError: (error) => {
  //     toast.failed(error.message ?? 'Failed to upload image');
  //   },
  // });

  const { mutate: addCategory } = useMutation({
    mutationKey: ['categories'],
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] });
      toast.success('Category added successfully');
      onClose();
    },
    onError: (error) => {
      toast.failed(error.message ?? 'Failed to add category');
    },
  });

  const handleSubmit = async (e?: React.FormEvent<HTMLFormElement>) => {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();

    if (categoryNameField.error) {
      return;
    }

    if (coverImagesField.value.length === 0) {
      toast.failed('Please select a cover image before submitting');
      return;
    }

    try {
      // 1. Upload Image First
      // const uploadResponse = await new Promise<{ url: string }>(
      //   (resolve, reject) => {
      //     uploadImage(
      //       {
      //         type: 'category',
      //         files: coverImagesField.value,
      //         bucket_type: 'public',
      //       },
      //       {
      //         onSuccess: (data) => resolve({ url: data.data.url }),
      //         onError: (error) => reject(error),
      //       },
      //     );
      //   },
      // );

      // 2. Then Submit Category
      addCategory({
        title: categoryNameField.value,
        addedBy: 'user-id', // Replace with actual user ID
        description: 'Category description', // Replace with actual description
        isDefault: true,
        slug: categoryNameField.value.toLowerCase().replace(/\s+/g, '-'),
        status: true,
      });
    } catch (error: unknown) {
      toast.failed((error as string) ?? 'Failed during image upload');
    }
  };

  return (
    <div className={cn('grid items-start gap-4', className)}>
      {/* Category Name */}
      <div className="grid gap-2">
        <Label htmlFor="category-name" className="text-xs">
          Category Name
        </Label>
        <Input
          id="category-name"
          type="text"
          placeholder="Category Name"
          value={categoryNameField.value}
          onBlur={categoryNameField.onBlur}
          onChange={(e) => categoryNameField.onChange(e.target.value)}
        />
        {categoryNameField.error && (
          <p className="text-failed text-xs">{categoryNameField.error}</p>
        )}
      </div>

      {/* Category Description */}
      {/* <div className="grid gap-2">
          <Label htmlFor="category-description">Category Description</Label>
          <Textarea id="category-description" placeholder="Description..." />
        </div> */}

      {/* Attach Category Cover */}
      <div className="grid gap-2">
        <Label className="text-xs">Attach Category Cover</Label>
        <FileUploader
          value={coverImagesField.value}
          onBlur={coverImagesField.onBlur}
          onValueChange={(files) => {
            coverImagesField.onChange(files);
          }}
          dropzoneOptions={{
            maxFiles: 1,
            accept: {
              'image/*': ['.jpg', '.jpeg', '.png'],
            },
            maxSize: 5 * 1024 * 1024, // 5MB
          }}
          reSelect={true}
        >
          <div className="flex items-center justify-between gap-2 rounded-md border border-dashed p-4">
            <FileInput
              required
              className="flex items-center justify-between gap-6"
            >
              <div className="flex items-center gap-6">
                {coverImagesField.value.length > 0 ? (
                  coverImagesField.value.map((file, idx) => (
                    <FileUploaderItem
                      key={file.name}
                      index={idx}
                      uploadProgress={0}
                      className="flex items-center gap-2"
                    >
                      <Avatar>
                        <Image
                          src={URL.createObjectURL(file)}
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
                  <h2 className="text-base font-bold text-black">
                    Category Cover
                  </h2>
                  <p className="text-grayscale-500 text-xs font-medium">
                    JPG and PNG format
                  </p>
                </div>
              </div>
              {/* <Button
                type="button"
                variant={'secondary'}
                disabled={coverImagesField.value.length === 0}
                className="rounded-full"
                onClick={(e) => {
                  e.stopPropagation();
                  uploadImage({
                    type: 'category',
                    files: coverImagesField.value,
                  });
                }}
              >
                Upload
              </Button> */}
            </FileInput>
          </div>
        </FileUploader>
        {/* {coverImagesField.error && (
          <p className="text-failed text-xs">{coverImagesField.error}</p>
        )} */}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-2">
        <Button
          type="button"
          variant="secondary"
          className="w-fit rounded-full"
          onClick={onClose}
        >
          Cancel
        </Button>
        <Button
          type="button"
          className="w-fit rounded-full"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            handleSubmit();
          }}
        >
          Add
        </Button>
      </div>
    </div>
  );
}
