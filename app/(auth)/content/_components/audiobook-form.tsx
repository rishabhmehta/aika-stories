'use client';

import { BreadcrumbNav } from '@/components/breadcrumb-nav';
import TopBar from '@/components/common/top-bar';
import MainLayout from '@/components/layout/main-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Trash2 } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Combobox } from '@/components/ui/combobox';
import { DrawerDialog } from '@/components/ui/drawer-dialog';
import { AddNewCategory } from './add-new-category';
import { AddNewPlaylist } from './add-new-playlist';
import { AddNewArtist } from './add-new-artist';
import { AddNewLanguage } from './add-new-language';
import { useCreateForm } from '@/contexts/form-context';
import { useMutation } from '@tanstack/react-query';
import { toast } from '@/components/ui/toast';
import { uploadFile } from '@/api/files';
import { AudioData, CreateAudioRequest } from '@/interfaces/audios';
import FieldContainer from '@/components/common/field-container';
import { GridTwoCols } from './grid-two-cols';
// import { getAudioDuration } from '@/utils/audio-utils';
// import { useAudioDurations } from '../_hooks/use-audio-duration';
import { useFormData } from '../_hooks/use-form-data';
import { AudioFileUploader } from './audio-file-uploader';
import { CoverImageUploader } from './cover-image-uploader';
import { FormField } from './form-field';
import { MultiSelect } from '@/components/multi-select';
import { ACTION_TYPE, FILE_TYPE } from '@/interfaces/files';
// import { Badge } from '@/components/ui/badge';

const predefinedTags = [
  { label: 'Horror', value: 'horror' },
  { label: 'Thriller', value: 'thriller' },
  { label: 'Mystery', value: 'mystery' },
  { label: 'Romance', value: 'romance' },
  { label: 'Science Fiction', value: 'science-fiction' },
  { label: 'Fantasy', value: 'fantasy' },
];

type AddNewAudiobookProps = {
  onFormSubmit: (data: Partial<CreateAudioRequest>) => void;
  deleteContent?: () => void;
  defaultValues?: AudioData;
  mode: 'edit' | 'add' | 'view';
};

const AudiobookForm = ({
  onFormSubmit,
  deleteContent,
  defaultValues,
  mode,
}: AddNewAudiobookProps) => {
  const { register } = useCreateForm();
  const { artistOptions, categoryOptions, languageOptions, playlistOptions } =
    useFormData();

  const title = register({
    name: 'title',
    initialValue: defaultValues?.title ?? '',
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Title is required';
      }
      return undefined;
    },
  });

  const playlist = register({
    name: 'playlist',
    initialValue: defaultValues?.playlistId?._id ?? '',
    required: false,
    validate: (value) => {
      if (!value) {
        return 'Playlist is required';
      }
      return undefined;
    },
  });

  const description = register({
    name: 'description',
    initialValue: defaultValues?.description ?? '',
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Description is required';
      }
      return undefined;
    },
  });

  const artistName = register({
    name: 'artistName',
    initialValue: defaultValues?.artistId._id ?? '',
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Artist Name is required';
      }
      return undefined;
    },
  });

  const category = register({
    name: 'category',
    initialValue: defaultValues?.categoryId._id ?? '',
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Category is required';
      }
      return undefined;
    },
  });

  const language = register({
    name: 'language',
    initialValue: defaultValues?.languageId._id ?? '',
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Language is required';
      }
      return undefined;
    },
  });

  const audioFilesField = register({
    name: 'audioFiles',
    initialValue: defaultValues?.audioFile
      ? [defaultValues.audioFile]
      : ([] as File[]),
    required: true,
    validate: (value) => {
      if (!value || value.length === 0) {
        return 'Audio files are required';
      }
      return undefined;
    },
  });

  const coverImagesField = register({
    name: 'coverImages',
    initialValue: defaultValues?.audioCoverImage
      ? [defaultValues.audioCoverImage]
      : ([] as File[]),
    required: true,
    validate: (value) => {
      if (!value || value.length === 0) {
        return 'Cover images are required';
      }
      return undefined;
    },
  });

  const premium = register({
    name: 'premium',
    initialValue: defaultValues?.premium,
    required: true,
  });

  const tags = register({
    name: 'tags',
    initialValue:
      typeof defaultValues?.tags === 'object'
        ? Object.values(defaultValues?.tags || {})
        : defaultValues?.tags || [],
    required: false,
  });

  const { mutate: uploadAudiobookFile } = useMutation({
    mutationKey: ['audiobook-files'],
    mutationFn: uploadFile,
  });

  // const audioDurations = useAudioDurations(audioFilesField.value);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      title.error ||
      description.error ||
      !artistName.value ||
      !category.value ||
      !language.value ||
      audioFilesField.error ||
      coverImagesField.error
    ) {
      toast.failed('Please fill all required fields');
      return;
    }

    try {
      let uploadAudioResponse = {
        id: defaultValues?.audioFile._id || '',
        // duration: Number(defaultValues?.audioFile?.duration) || 0, // Keep existing duration in seconds
      };

      // If a new audio file is uploaded
      if (audioFilesField.value[0] instanceof File) {
        const audioFile = audioFilesField.value[0] as File;

        // Get the actual audio duration in seconds
        // const audioDuration = await getAudioDuration(audioFile);

        // Upload the file
        const uploadResponse = await new Promise<{
          id: string;
          // size: number; // This is file size in bytes, not duration
        }>((resolve, reject) => {
          uploadAudiobookFile(
            {
              fileType: FILE_TYPE.PRIVATE,
              file: audioFile,
              actionType: ACTION_TYPE.AUDIO_FILES,
            },
            {
              onSuccess: (data) =>
                resolve({
                  id: data.data.id,
                  // size: data.data.size, // Use size for file size in bytes
                }),
              onError: (error) => reject(error),
            },
          );
        });

        uploadAudioResponse = {
          id: uploadResponse.id,
          // duration: audioDuration, // Use calculated duration in seconds
        };
      }

      let uploadImageResponse = {
        id: defaultValues?.audioCoverImage._id || '',
      };

      if (coverImagesField.value[0] instanceof File) {
        uploadImageResponse = await new Promise<{
          id: string;
          // size: number;
        }>((resolve, reject) => {
          uploadAudiobookFile(
            {
              fileType: FILE_TYPE.PUBLIC,
              file: coverImagesField.value[0] as File,
              actionType: ACTION_TYPE.AUDIO_COVER_IMAGE,
            },
            {
              onSuccess: (data) =>
                resolve({
                  id: data.data.id,
                  //  size: data.data.size
                }),
              onError: (error) => reject(error),
            },
          );
        });
      }

      onFormSubmit({
        title: title.value,
        description: description.value,
        tags: tags.value,
        artistId: artistName.value,
        languageId: language.value,
        categoryId: category.value,
        totalDuration: 0, // TODO: Calculate total duration
        premium: premium.value,
        metaTags: {
          // TODO: Populate meta tags
          keywords: [],
          description: '',
        },
        audioFileId: uploadAudioResponse.id,
        audioCoverImageId: uploadImageResponse.id,
        ogFileIds: [], // TODO: Populate OG file IDs
        // file_extension:
        //   audioFilesField.value[0] instanceof File
        //     ? audioFilesField.value[0].name.split('.').pop() || ''
        //     : (defaultValues?.audioFile?.extension ?? ''),
        // file_duration: uploadAudioResponse.duration, // Now correctly in seconds
        // playlistId: playlist.value,
      });
    } catch (error: unknown) {
      toast.failed((error as Error).message || 'Failed during upload process');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="sticky top-0 right-0 left-0 z-50 border-b bg-white">
        <TopBar>
          <div className="flex grow items-center justify-between">
            <BreadcrumbNav />
            <div className="flex items-center gap-2">
              {mode === 'edit' && (
                <Button
                  variant="ghost"
                  type="button"
                  onClick={deleteContent ? () => deleteContent() : undefined}
                >
                  <Trash2 />
                </Button>
              )}
              {mode !== 'view' && (
                <Button className="rounded-full" type="submit">
                  Publish
                </Button>
              )}
            </div>
          </div>
        </TopBar>
      </div>
      <MainLayout>
        <div className="space-y-6">
          <FieldContainer title="Audiobook Information">
            <GridTwoCols>
              <FormField label="Audiobook Title" error={title.error}>
                <Input
                  type="text"
                  placeholder="Audiobook Name"
                  name="audiobook-title"
                  value={title.value}
                  onChange={(e) => title.onChange(e.target.value)}
                  onBlur={title.onBlur}
                  className="text-xs"
                  disabled={mode === 'view'}
                />
              </FormField>
              <FormField
                label="Select Playlist (Optional)"
                error={playlist.error}
              >
                <Combobox
                  options={playlistOptions}
                  valueKey="_id"
                  labelKey="name"
                  value={playlist.value}
                  onSelect={(value) => {
                    if (!value) return;
                    playlist.onChange(value as string);
                  }}
                  placeholder="Select Playlist"
                  addNewCta={
                    <DrawerDialog
                      text="Add New Playlist"
                      title="Add New Playlist"
                    >
                      {({ onClose }) => <AddNewPlaylist onClose={onClose} />}
                    </DrawerDialog>
                  }
                  className="w-full rounded-md text-sm"
                  disabled={mode === 'view'}
                />
              </FormField>
            </GridTwoCols>

            <FormField label="Language" error={language.error}>
              <Combobox
                options={languageOptions}
                valueKey="_id"
                labelKey="title"
                value={language.value}
                onSelect={(value) => {
                  console.log('value:', value);

                  if (!value) return;
                  language.onChange(value as string);
                }}
                placeholder="Select Language"
                addNewCta={
                  <DrawerDialog
                    text="Add New Language"
                    title="Add New Language"
                  >
                    {({ onClose }) => <AddNewLanguage onClose={onClose} />}
                  </DrawerDialog>
                }
                className="w-full rounded-md text-sm"
                disabled={mode === 'view'}
              />
            </FormField>

            <FormField label="Tags">
              <MultiSelect
                options={predefinedTags}
                onValueChange={tags.onChange}
                defaultValue={tags.value}
                placeholder="Type to add tags or select from options..."
                searchable={true}
                autoSize={true}
                maxCount={10}
                singleLine={false}
                className="w-full py-0"
                disabled={mode === 'view'}
              />

              {/* <div className="mt-4">
                  <h4 className="mb-2 font-medium">Selected Tags:</h4>
                  <div className="flex flex-wrap gap-2">
                    {tags.value.length > 0 ? (
                      tags.value.map((tag) => (
                        <Badge key={tag} variant="time">
                          {tag}
                        </Badge>
                      ))
                    ) : (
                      <span className="text-muted-foreground">
                        No tags selected
                      </span>
                    )}
                  </div>
                </div> */}
            </FormField>

            <FormField label="Audiobook Description" error={description.error}>
              <Textarea
                placeholder="Description..."
                className="text-xs"
                value={description.value}
                onChange={(e) => description.onChange(e.target.value)}
                onBlur={description.onBlur}
                disabled={mode === 'view'}
              />
            </FormField>
          </FieldContainer>
          <FieldContainer title="Artist & Category">
            <GridTwoCols>
              <FormField label="Artist Name" error={artistName.error}>
                <Combobox
                  options={artistOptions}
                  valueKey="id"
                  labelKey="title"
                  value={artistName.value}
                  onSelect={(value) => {
                    if (!value) return;
                    artistName.onChange(value as string);
                  }}
                  placeholder="Select Artist"
                  addNewCta={
                    <DrawerDialog text="Add new artist" title="Add new artist">
                      {({ onClose }) => <AddNewArtist onClose={onClose} />}
                    </DrawerDialog>
                  }
                  className="w-full rounded-md text-sm"
                  disabled={mode === 'view'}
                />
              </FormField>
              <FormField label="Category" error={category.error}>
                <Combobox
                  options={categoryOptions}
                  valueKey="id"
                  labelKey="title"
                  value={category.value}
                  onSelect={(value) => {
                    if (!value) return;
                    category.onChange(value as string);
                  }}
                  placeholder="Select Category"
                  addNewCta={
                    <DrawerDialog
                      text="Add New Category"
                      title="Add New Category"
                    >
                      {({ onClose }) => <AddNewCategory onClose={onClose} />}
                    </DrawerDialog>
                  }
                  className="w-full rounded-md text-sm"
                  disabled={mode === 'view'}
                />
              </FormField>
            </GridTwoCols>
          </FieldContainer>
          <FieldContainer title="Media Files">
            <FormField label="Attach Files">
              <AudioFileUploader
                audioFiles={audioFilesField.value as (string | File)[]}
                audioDurations={{}}
                onValueChange={(files) => audioFilesField.onChange(files)}
                onBlur={audioFilesField.onBlur}
                disabled={mode === 'view'}
                // defaultFileDuration={
                //   defaultValues?.file_duration
                //     ? Number(defaultValues.file_duration)
                //     : undefined
                // }
              />
            </FormField>
            <FormField label="Attach Audiobook Cover">
              <CoverImageUploader
                coverImages={coverImagesField.value as (string | File)[]}
                onValueChange={(files) => coverImagesField.onChange(files)}
                onBlur={coverImagesField.onBlur}
                disabled={mode === 'view'}
              />
            </FormField>
          </FieldContainer>
          <FieldContainer title="Premium Settings">
            <div className="flex items-center justify-between gap-4 rounded-md border p-4">
              <Label className="text-foreground text-base font-semibold">
                Mark this content as paid
              </Label>
              <Switch
                checked={premium.value}
                onCheckedChange={(checked) => premium.onChange(checked)}
                onBlur={premium.onBlur}
                disabled={mode === 'view'}
              />
            </div>
          </FieldContainer>
        </div>
      </MainLayout>
    </form>
  );
};

export default AudiobookForm;
