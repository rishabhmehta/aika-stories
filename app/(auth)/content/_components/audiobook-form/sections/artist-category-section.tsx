'use client';

import FieldContainer from '@/components/common/field-container';
import { Combobox } from '@/components/ui/combobox';
import { DrawerDialog } from '@/components/ui/drawer-dialog';
import { FormField } from '../../form-field';
import { GridTwoCols } from '../../grid-two-cols';
import { AddNewArtist } from './../sub-forms/add-new-artist';
import { AddNewCategory } from './../sub-forms/add-new-category';
import type { RegisteredField } from '@/contexts/form-context';

type Mode = 'edit' | 'add' | 'view';

type ArtistCategorySectionProps = {
  artistName: RegisteredField<string>;
  category: RegisteredField<string>;
  artistOptions: Array<{ id: string; title: string }>;
  categoryOptions: Array<{ id: string; title: string }>;
  mode: Mode;
};

export function ArtistCategorySection({
  artistName,
  category,
  artistOptions,
  categoryOptions,
  mode,
}: ArtistCategorySectionProps) {
  return (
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
