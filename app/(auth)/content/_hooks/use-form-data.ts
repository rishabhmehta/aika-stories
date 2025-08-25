import { useMemo } from 'react';
import useCategories from '@/hooks/use-categories';
import usePlaylists from '@/hooks/use-playlists';
import useArtists from '@/hooks/use-artists';
import useLanguages from '@/hooks/use-languages';

export const useFormData = () => {
  const { data: playlistsData } = usePlaylists();
  const { data: artistsData } = useArtists();
  const { data: categoriesData } = useCategories();
  const { data: languagesData } = useLanguages();

  const playlistOptions = useMemo(
    () => playlistsData?.data.records ?? [],
    [playlistsData],
  );

  const artistOptions = useMemo(
    () => artistsData?.data.records ?? [],
    [artistsData],
  );

  const categoryOptions = useMemo(
    () => categoriesData?.data.records ?? [],
    [categoriesData],
  );

  const languageOptions = useMemo(
    () => languagesData?.data.records ?? [],
    [languagesData],
  );

  return {
    playlistOptions,
    artistOptions,
    categoryOptions,
    languageOptions,
  };
};
