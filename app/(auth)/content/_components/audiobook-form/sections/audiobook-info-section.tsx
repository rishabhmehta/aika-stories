'use client';

import FieldContainer from '@/components/common/field-container';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Combobox } from '@/components/ui/combobox';
import { DrawerDialog } from '@/components/ui/drawer-dialog';
import { MultiSelect } from '@/components/multi-select';
import { FormField } from '../../../../../../components/common/form-field';
import { GridTwoCols } from '../../grid-two-cols';
import { AddNewPlaylist } from '../sub-forms/add-new-playlist';
// import { AddNewLanguage } from '../sub-forms/add-new-language';
import type { RegisteredField } from '@/contexts/form-context';
import { formatISBN } from '@/utils/isbn-utils';

type Mode = 'edit' | 'add' | 'view';

type AudiobookInfoSectionProps = {
  title: RegisteredField<string>;
  playlist: RegisteredField<string>;
  language: RegisteredField<string>;
  tags: RegisteredField<string[]>;
  description: RegisteredField<string>;
  playlistOptions: Array<{ _id: string; name: string }>;
  languageOptions: Array<{ _id: string; title: string }>;
  isbn: RegisteredField<string>;
  mode: Mode;
};

const predefinedTags = [
  { label: 'Horror', value: 'horror' },
  { label: 'Thriller', value: 'thriller' },
  { label: 'Mystery', value: 'mystery' },
  { label: 'Romance', value: 'romance' },
  { label: 'Science Fiction', value: 'science-fiction' },
  { label: 'Fantasy', value: 'fantasy' },
];

export function AudiobookInfoSection({
  title,
  playlist,
  language,
  tags,
  description,
  playlistOptions,
  languageOptions,
  isbn,
  mode,
}: AudiobookInfoSectionProps) {
  return (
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
        <FormField label="Select Playlist (Optional)" error={playlist.error}>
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
              <DrawerDialog text="Add New Playlist" title="Add New Playlist">
                {({ onClose }) => <AddNewPlaylist onClose={onClose} />}
              </DrawerDialog>
            }
            className="w-full rounded-md text-sm"
            disabled={mode === 'view'}
          />
        </FormField>
      </GridTwoCols>
      <GridTwoCols>
        <FormField label="Language" error={language.error}>
          <Combobox
            options={languageOptions}
            valueKey="_id"
            labelKey="title"
            value={language.value}
            onSelect={(value) => {
              if (!value) return;
              language.onChange(value as string);
            }}
            placeholder="Select Language"
            // addNewCta={
            //   <DrawerDialog text="Add New Language" title="Add New Language">
            //     {({ onClose }) => <AddNewLanguage onClose={onClose} />}
            //   </DrawerDialog>
            // }
            className="w-full rounded-md text-sm"
            disabled={mode === 'view'}
          />
        </FormField>
        <FormField label="ISBN" error={isbn.error}>
          <Input
            type="text"
            placeholder="International Standard Book Number"
            name="audiobook-isbn"
            value={isbn.value}
            onChange={(e) => isbn.onChange(formatISBN(e.target.value))}
            onBlur={isbn.onBlur}
            className="text-xs"
            disabled={mode === 'view'}
          />
        </FormField>
      </GridTwoCols>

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
  );
}

export default AudiobookInfoSection;
