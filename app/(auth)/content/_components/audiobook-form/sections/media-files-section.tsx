'use client';

import FieldContainer from '@/components/common/field-container';
import { FormField } from '../../../../../../components/common/form-field';
import { AudioFileUploader } from './../file-uploaders/audio-file-uploader';
import { CoverImageUploader } from './../file-uploaders/cover-image-uploader';
import type { RegisteredField } from '@/contexts/form-context';
import type { AudioFile } from '@/interfaces/audios';

type Mode = 'edit' | 'add' | 'view';

type MediaFilesSectionProps = {
  audioFilesField: RegisteredField<File[] | AudioFile[]>;
  coverImagesField: RegisteredField<string[] | File[]>;
  mode: Mode;
};

export function MediaFilesSection({
  audioFilesField,
  coverImagesField,
  mode,
}: MediaFilesSectionProps) {
  return (
    <FieldContainer title="Media Files">
      <FormField label="Attach Files">
        <AudioFileUploader
          audioFiles={audioFilesField.value}
          audioDurations={{}}
          onValueChange={(files) => audioFilesField.onChange(files)}
          onBlur={audioFilesField.onBlur}
          disabled={mode === 'view'}
        />
      </FormField>
      <FormField label="Attach Audiobook Cover">
        <CoverImageUploader
          coverImages={coverImagesField.value}
          onValueChange={(files) => coverImagesField.onChange(files)}
          onBlur={coverImagesField.onBlur}
          disabled={mode === 'view'}
        />
      </FormField>
    </FieldContainer>
  );
}

export default MediaFilesSection;
