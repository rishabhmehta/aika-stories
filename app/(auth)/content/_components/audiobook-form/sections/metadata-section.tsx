'use client';

import FieldContainer from '@/components/common/field-container';
import { FormField } from '../../../../../../components/common/form-field';
import { MultiSelect } from '@/components/multi-select';
import { Textarea } from '@/components/ui/textarea';
import type { RegisteredField } from '@/contexts/form-context';
import OgFilesUploader from '../file-uploaders/og-files-uploader';
import type { AudioFile } from '@/interfaces/audios';

type Mode = 'edit' | 'add' | 'view';

type MetadataSectionProps = {
  metaKeywords: RegisteredField<string[]>;
  metaDescription: RegisteredField<string>;
  ogFilesField: RegisteredField<AudioFile[] | File[]>;
  mode: Mode;
};

const seoKeywordOptions = [
  { label: 'audiobook', value: 'audiobook' },
  { label: 'story', value: 'story' },
  { label: 'podcast', value: 'podcast' },
  { label: 'narration', value: 'narration' },
  { label: 'hindi', value: 'hindi' },
  { label: 'english', value: 'english' },
];

export function MetadataSection({
  metaKeywords,
  metaDescription,
  ogFilesField,
  mode,
}: MetadataSectionProps) {
  return (
    <FieldContainer title="Metadata">
      <FormField label="OG Images">
        <OgFilesUploader
          ogFiles={ogFilesField.value}
          onValueChange={(files) => ogFilesField.onChange(files)}
          onBlur={ogFilesField.onBlur}
          disabled={mode === 'view'}
        />
      </FormField>

      <FormField label="SEO Keywords">
        <MultiSelect
          options={seoKeywordOptions}
          onValueChange={metaKeywords.onChange}
          defaultValue={metaKeywords.value}
          placeholder="Type and press Enter to add keywords, or select from options..."
          searchable={true}
          autoSize={true}
          maxCount={10}
          singleLine={false}
          className="w-full py-0"
          disabled={mode === 'view'}
        />
      </FormField>

      <FormField label="Meta Description" error={metaDescription.error}>
        <Textarea
          placeholder="Short SEO description..."
          className="text-xs"
          value={metaDescription.value}
          onChange={(e) => metaDescription.onChange(e.target.value)}
          onBlur={metaDescription.onBlur}
          disabled={mode === 'view'}
        />
      </FormField>
    </FieldContainer>
  );
}

export default MetadataSection;
