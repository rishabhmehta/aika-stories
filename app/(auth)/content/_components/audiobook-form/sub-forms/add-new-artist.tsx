// import { Avatar } from '@/components/ui/avatar';
// import { RxAvatar } from 'react-icons/rx';
// import {
//   FileInput,
//   FileUploader,
//   FileUploaderItem,
// } from '@/components/ui/file-input/file-upload';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
// import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useCreateForm } from '@/contexts/form-context';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createArtist } from '@/api/artists';
import { toast } from '@/components/ui/toast';

export function AddNewArtist({
  className,
  onClose,
}: {
  className?: string;
  onClose: () => void;
}) {
  const { register } = useCreateForm();

  const artistName = register({
    name: 'artistName',
    initialValue: '',
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Artist name is required';
      }
      return undefined;
    },
  });

  // const coverImages = register({
  //   name: 'coverImages',
  //   initialValue: [] as File[],
  //   required: true,
  //   validate: (value) => {
  //     if (value.length === 0) {
  //       return 'Cover image is required';
  //     }
  //     return undefined;
  //   },
  // });

  const queryClient = useQueryClient();

  const { mutate: addArtist } = useMutation({
    mutationKey: ['artists'],
    mutationFn: createArtist,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['artists'] });
      toast.success('Artist added successfully');
      onClose();
    },
    onError: (error) => {
      toast.failed(error?.message || 'Something went wrong');
    },
  });

  const handleSubmit = (e?: React.FormEvent<HTMLFormElement>) => {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    if (artistName.error) {
      return;
    }
    addArtist({
      title: artistName.value,
    });
  };
  return (
    <div className={cn('grid items-start gap-4', className)}>
      {/* Artist Name */}
      <div className="grid gap-2">
        <Label className="text-xs" htmlFor="artist-name">
          Artist Name
        </Label>
        <Input
          id="artist-name"
          type="text"
          placeholder="Artist Name"
          value={artistName.value}
          onBlur={artistName.onBlur}
          onChange={(e) => artistName.onChange(e.target.value)}
        />
        {artistName.error && (
          <p className="text-failed text-xs">{artistName.error}</p>
        )}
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
