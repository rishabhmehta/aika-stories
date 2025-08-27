'use client';

import { BreadcrumbNav } from '@/components/breadcrumb-nav';
import TopBar from '@/components/common/top-bar';
import MainLayout from '@/components/layout/main-layout';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { useCreateForm } from '@/contexts/form-context';
import { useMutation } from '@tanstack/react-query';
import { toast } from '@/components/ui/toast';
import { uploadFile } from '@/api/files';
import { AudioData, AudioFile, CreateAudioRequest } from '@/interfaces/audios';
// import { getAudioDuration } from '@/utils/audio-utils';
// import { useAudioDurations } from '../_hooks/use-audio-duration';
import { useFormData } from '../../../../../hooks/use-form-data';
import AudiobookInfoSection from './sections/audiobook-info-section';
import ArtistCategorySection from './sections/artist-category-section';
import MediaFilesSection from './sections/media-files-section';
import PremiumSettingsSection from './sections/premium-settings-section';
// import MetadataSection from './sections/metadata-section';
import {
  ACTION_TYPE,
  FILE_TYPE,
  type FileUploadRequest,
  type FileUploadResponse,
} from '@/interfaces/files';
import { useState } from 'react';
import { getAudioDuration } from '@/utils/audio-utils';
// import { Badge } from '@/components/ui/badge';

type AddNewAudiobookProps = {
  onFormSubmit?: (data: Partial<CreateAudioRequest>) => Promise<void>;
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
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    initialValue: defaultValues?.playlist?._id ?? '',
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

  const narratorArtists = register({
    name: 'narratorArtists',
    initialValue: defaultValues?.narratorArtists.map((a) => a._id) ?? [],
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Narrator is required';
      }
      return undefined;
    },
  });

  const writerArtists = register({
    name: 'writerArtists',
    initialValue: defaultValues?.writerArtists.map((a) => a._id) ?? [],
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Writer is required';
      }
      return undefined;
    },
  });

  const category = register({
    name: 'category',
    initialValue: defaultValues?.category?._id ?? '',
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
    initialValue: defaultValues?.language?._id ?? '',
    required: true,
    validate: (value) => {
      if (!value) {
        return 'Language is required';
      }
      return undefined;
    },
  });

  const isbn = register({
    name: 'isbn',
    initialValue: defaultValues?.ISBN ?? '',
    required: true,
    validate: (value) => {
      if (!value) {
        return 'ISBN is required';
      }
      return undefined;
    },
  });

  const audioFilesField = register({
    name: 'audioFiles',
    initialValue: defaultValues?.audioFile
      ? [defaultValues.audioFile]
      : ([] as File[] | AudioFile[]),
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
    initialValue: defaultValues?.audioCoverImage?.url
      ? [defaultValues.audioCoverImage?.url]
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

  // const metaKeywords = register({
  //   name: 'metaKeywords',
  //   initialValue: defaultValues?.metaTags?.keywords || [],
  //   required: false,
  // });

  // const metaDescription = register({
  //   name: 'metaDescription',
  //   initialValue: defaultValues?.metaTags?.description || '',
  //   required: false,
  //   validate: () => undefined,
  // });

  // const ogFilesField = register<AudioFile[] | File[]>({
  //   name: 'ogFiles',
  //   initialValue: (defaultValues?.ogFiles as AudioFile[]) || ([] as File[]),
  //   required: false,
  // });

  const { mutateAsync: uploadAudiobookFile } = useMutation<
    FileUploadResponse,
    unknown,
    FileUploadRequest
  >({
    mutationKey: ['audiobook-files'],
    mutationFn: uploadFile,
  });

  // const audioDurations = useAudioDurations(audioFilesField.value);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      title.error ||
      description.error ||
      !narratorArtists.value ||
      !narratorArtists.value.length ||
      !writerArtists.value ||
      !writerArtists.value.length ||
      !category.value ||
      !language.value ||
      audioFilesField.error ||
      coverImagesField.error
    ) {
      toast.failed('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      let uploadAudioResponse = {
        id: defaultValues?.audioFile?._id || '',
        duration: Number(defaultValues?.totalDuration) || 0, // Keep existing duration in seconds
      };

      // If a new audio file is uploaded
      if (audioFilesField.value[0] instanceof File) {
        const audioFile = audioFilesField.value[0] as File;

        // Get the actual audio duration in seconds
        const duration = await getAudioDuration(audioFile);

        // Upload the file using mutateAsync for a direct Promise
        const data = await uploadAudiobookFile({
          fileType: FILE_TYPE.PRIVATE,
          file: audioFile,
          actionType: ACTION_TYPE.AUDIO_FILES,
        });

        uploadAudioResponse = {
          id: data.data._id,
          duration,
        };
      }

      let uploadImageResponse = {
        id: defaultValues?.audioCoverImage?._id || '',
      };

      if (coverImagesField.value[0] instanceof File) {
        const imageData = await uploadAudiobookFile({
          fileType: FILE_TYPE.PUBLIC,
          file: coverImagesField.value[0] as File,
          actionType: ACTION_TYPE.AUDIO_COVER_IMAGE,
        });
        uploadImageResponse = { id: imageData.data._id };
      }

      // Upload OG images if any new ones were selected
      // let ogFileIds: string[] =
      //   (defaultValues?.ogFiles?.map((f) => f._id) as string[] | undefined) ||
      //   [];
      // if (ogFilesField.value && ogFilesField.value.length > 0) {
      //   const newOgFiles = ogFilesField.value.filter(
      //     (f) => f instanceof File,
      //   ) as File[];
      //   if (newOgFiles.length > 0) {
      //     const uploaded = await Promise.all(
      //       newOgFiles.map((file) =>
      //         uploadAudiobookFile({
      //           fileType: FILE_TYPE.PUBLIC,
      //           file,
      //           actionType: ACTION_TYPE.AUDIO_OG_FILES,
      //         }),
      //       ),
      //     );
      //     ogFileIds = [...ogFileIds, ...uploaded.map((res) => res.data._id)];
      //   }
      // }
      if (onFormSubmit)
        await onFormSubmit({
          title: title.value,
          description: description.value,
          tags: tags.value,
          languageId: language.value,
          categoryId: category.value,
          playlistId: playlist.value,
          premium: premium.value,
          audioFileId: uploadAudioResponse.id,
          audioCoverImageId: uploadImageResponse.id,
          totalDuration: uploadAudioResponse.duration,
          ISBN: isbn.value,
          narratorArtistIds: narratorArtists.value,
          writerArtistIds: writerArtists.value,
          // ogFileIds,
          // metaTags: {
          //   keywords: metaKeywords.value || [],
          //   description: metaDescription.value || '',
          // },
        });
    } catch (error: unknown) {
      console.log(error);

      toast.failed((error as Error).message || 'Failed during upload process');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="sticky top-0 right-0 left-0 z-50 border-b bg-white">
        <TopBar>
          <div className="flex grow items-center justify-between">
            <BreadcrumbNav />
            <div className="flex items-center gap-2">
              {mode !== 'add' && (
                <Button
                  variant="ghost"
                  type="button"
                  onClick={deleteContent ? () => deleteContent() : undefined}
                >
                  <Trash2 />
                </Button>
              )}
              {mode !== 'view' && (
                <Button
                  className="rounded-full"
                  type="submit"
                  disabled={isSubmitting}
                >
                  Publish
                </Button>
              )}
            </div>
          </div>
        </TopBar>
      </div>
      <MainLayout>
        <div className="space-y-6">
          <AudiobookInfoSection
            title={title}
            playlist={playlist}
            language={language}
            tags={tags}
            description={description}
            playlistOptions={playlistOptions as { _id: string; name: string }[]}
            languageOptions={
              languageOptions as { _id: string; title: string }[]
            }
            isbn={isbn}
            mode={mode}
          />

          <ArtistCategorySection
            narratorArtists={narratorArtists}
            writerArtists={writerArtists}
            category={category}
            artistOptions={artistOptions}
            categoryOptions={categoryOptions as { id: string; title: string }[]}
            mode={mode}
          />

          <MediaFilesSection
            audioFilesField={audioFilesField}
            coverImagesField={coverImagesField}
            mode={mode}
          />

          {/* <MetadataSection
            metaKeywords={metaKeywords}
            metaDescription={metaDescription}
            ogFilesField={ogFilesField}
            mode={mode}
          /> */}

          <PremiumSettingsSection premium={premium} mode={mode} />
        </div>
      </MainLayout>
    </form>
  );
};

export default AudiobookForm;
