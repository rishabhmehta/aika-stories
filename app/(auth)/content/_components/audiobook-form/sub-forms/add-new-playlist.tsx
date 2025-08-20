import { Avatar, AvatarImage } from '@/components/ui/avatar';
import { RxAvatar } from 'react-icons/rx';
import {
  FileInput,
  FileUploader,
  FileUploaderItem,
} from '@/components/ui/file-input/file-upload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useCreateForm } from '@/contexts/form-context';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postPlaylist } from '@/api/playlists';
// import { uploadFile } from '@/api/files';
import { toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';
import { FileUploadRequest, FileUploadResponse } from '@/interfaces/files';
import { uploadFile } from '@/api/files';

// type UploadFileArgs = {
//   type:
//     | 'audio'
//     | 'category'
//     | 'playlist'
//     | 'profile'
//     | 'routine'
//     | 'audio-image';
//   files: File[];
//   bucket_type: 'public' | 'private';
// };

// type UploadFileResponse = {
//   data: {
//     url: string;
//   };
// };

export function AddNewPlaylist({
  className,
  onClose,
}: {
  className?: string;
  onClose: () => void;
}) {
  const { register } = useCreateForm();
  const queryClient = useQueryClient();

  const playlistNameField = register({
    name: 'playlistName',
    initialValue: '',
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Playlist name is required';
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

  const playlistDescriptionField = register({
    name: 'playlistDescription',
    initialValue: '',
    required: false,
  });

  const { mutateAsync: uploadImage } = useMutation<
    FileUploadResponse,
    Error,
    FileUploadRequest
  >({
    mutationKey: ['playlist-image'],
    mutationFn: uploadFile,
    onSuccess: (_data) => {
      toast.success('Image uploaded successfully');
    },
    onError: (error) => {
      toast.failed(error.message ?? 'Failed to upload image');
    },
    retry: false,
  });

  const { mutate: addPlaylist } = useMutation({
    mutationKey: ['playlists'],
    mutationFn: postPlaylist,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['playlists'],
      });
      toast.success('Playlist added successfully');
      onClose();
    },
    onError: (error: Error) => {
      toast.failed(error.message ?? 'Failed to add playlist');
    },
  });

  const handleSubmit = async (e?: React.FormEvent<HTMLFormElement>) => {
    // Prevent default only if coming from a form submit
    if (e && typeof e.preventDefault === 'function') e.preventDefault();

    if (playlistNameField.error || !playlistNameField.value) {
      toast.failed('Please enter a valid playlist name');
      return;
    }

    if (coverImagesField.value.length === 0) {
      toast.failed('Please select a cover image before submitting');
      return;
    }

    try {
      // 1. Upload image first
      const uploadResponse = await uploadImage({
        file: coverImagesField.value[0],
        fileType: 'PUBLIC',
        actionType: 'PLAYLIST_COVER',
      });

      // 2. Then submit playlist with uploaded image URL
      addPlaylist({
        name: playlistNameField.value,
        description: playlistDescriptionField.value || '',
        addedByType: 'ADMIN', // TODO: admin as well as content managers can add playlists
        featured: false,
        recommended: false,
        premium: false,
        playlistCoverImageId: uploadResponse.data._id,
        audioIds: [],
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.failed(error.message ?? 'Failed during image upload');
      } else {
        toast.failed('Failed during image upload');
      }
    }
  };

  return (
    <div className={cn('grid items-start gap-4', className)}>
      {/* Playlist Name */}
      <div className="grid gap-2">
        <Label className="text-xs" htmlFor="playlist-name">
          Playlist Name
        </Label>
        <Input
          id="playlist-name"
          type="text"
          placeholder="Playlist Name"
          value={playlistNameField.value}
          onBlur={playlistNameField.onBlur}
          onChange={(e) => {
            playlistNameField.onChange(e.target.value);
          }}
        />
        {playlistNameField.error && (
          <p className="text-failed text-xs">{playlistNameField.error}</p>
        )}
      </div>

      {/* Playlist Description */}
      <div className="grid gap-2">
        <Label className="text-xs" htmlFor="playlist-description">
          Playlist Description
        </Label>
        <Textarea
          id="playlist-description"
          placeholder="Description..."
          value={playlistDescriptionField.value}
          onBlur={playlistDescriptionField.onBlur}
          onChange={(e) => {
            playlistDescriptionField.onChange(e.target.value);
          }}
        />
        {playlistDescriptionField.error && (
          <p className="text-failed text-xs">
            {playlistDescriptionField.error}
          </p>
        )}
      </div>

      {/* Cover Image Upload */}
      <div className="grid gap-2">
        <Label className="text-xs">Attach Playlist Cover</Label>
        <FileUploader
          value={coverImagesField.value}
          onValueChange={(files) => {
            coverImagesField.onChange(files);
          }}
          onBlur={coverImagesField.onBlur}
          dropzoneOptions={{
            maxFiles: 1,
            accept: {
              'image/*': ['.jpg', '.jpeg', '.png'],
            },
            maxSize: 5 * 1024 * 1024, // 5MB
          }}
          reSelect={true}
        >
          <FileInput className="flex cursor-pointer items-center justify-between gap-2 rounded-md border border-dashed p-4 transition-colors hover:border-gray-300">
            <div className="flex items-center gap-4">
              {coverImagesField.value.length > 0 ? (
                coverImagesField.value.map((file: File, idx: number) => (
                  <FileUploaderItem
                    key={file.name}
                    index={idx}
                    uploadProgress={0}
                    className="flex items-center gap-2"
                  >
                    <Avatar className="size-10">
                      <AvatarImage
                        src={URL.createObjectURL(file)}
                        alt={`Preview ${file.name}`}
                        className="h-full w-full object-cover"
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
                  Playlist Cover
                </h2>
                <p className="text-grayscale-500 text-xs font-medium">
                  JPG and PNG format
                </p>
              </div>
            </div>
            <Button
              variant={'secondary'}
              className="pointer-events-none rounded-full"
              type="button"
            >
              Upload
            </Button>
          </FileInput>
        </FileUploader>
        {coverImagesField.error && (
          <p className="text-failed text-xs">{coverImagesField.error}</p>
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
