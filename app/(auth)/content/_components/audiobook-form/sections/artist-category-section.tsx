'use client';

import FieldContainer from '@/components/common/field-container';
import { Combobox } from '@/components/ui/combobox';
import { DrawerDialog } from '@/components/ui/drawer-dialog';
import { FormField } from '../../../../../../components/common/form-field';
import { GridTwoCols } from '../../grid-two-cols';
import { AddNewArtist } from './../sub-forms/add-new-artist';
import { AddNewCategory } from './../sub-forms/add-new-category';
import type { RegisteredField } from '@/contexts/form-context';
import { Artist } from '@/interfaces/artist';

type Mode = 'edit' | 'add' | 'view';

type ArtistCategorySectionProps = {
  narratorArtists: RegisteredField<string[]>;
  writerArtists: RegisteredField<string[]>;
  category: RegisteredField<string>;
  artistOptions: Artist[];
  categoryOptions: Array<{ id: string; title: string }>;
  mode: Mode;
};

export function ArtistCategorySection({
  narratorArtists,
  writerArtists,
  category,
  artistOptions,
  categoryOptions,
  mode,
}: ArtistCategorySectionProps) {
  const narratorOptions = artistOptions.filter(
    (artist) => artist.type === 'NARRATOR',
  );

  const writerOptions = artistOptions.filter(
    (artist) => artist.type === 'WRITER',
  );

  return (
    <FieldContainer title="Artist & Category">
      <GridTwoCols>
        <FormField label="Narrator" error={narratorArtists.error}>
          <Combobox
            options={narratorOptions}
            valueKey="_id"
            labelKey="title"
            values={narratorArtists.value}
            onChange={(value) => {
              if (!value) return;
              narratorArtists.onChange(value);
            }}
            placeholder="Select Artist"
            addNewCta={
              <DrawerDialog text="Add new artist" title="Add new artist">
                {({ onClose }) => (
                  <AddNewArtist type="NARRATOR" onClose={onClose} />
                )}
              </DrawerDialog>
            }
            className="w-full rounded-md text-sm"
            disabled={mode === 'view'}
          />
        </FormField>
        <FormField label="Writer" error={writerArtists.error}>
          <Combobox
            options={writerOptions}
            valueKey="_id"
            labelKey="title"
            values={writerArtists.value}
            onChange={(value) => {
              if (!value) return;
              writerArtists.onChange(value);
            }}
            placeholder="Select Artist"
            addNewCta={
              <DrawerDialog text="Add new artist" title="Add new artist">
                {({ onClose }) => (
                  <AddNewArtist type="WRITER" onClose={onClose} />
                )}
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
              <DrawerDialog text="Add New Category" title="Add New Category">
                {({ onClose }) => <AddNewCategory onClose={onClose} />}
              </DrawerDialog>
            }
            className="w-full rounded-md text-sm"
            disabled={mode === 'view'}
          />
        </FormField>
      </GridTwoCols>
    </FieldContainer>
  );
}

export default ArtistCategorySection;
