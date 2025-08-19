import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
// import { getPlaylists } from '@/api/playlists';
import { fetchArtists } from '@/api/artists';
import { fetchCategories } from '@/api/categories';
import { fetchLanguages } from '@/api/language';

export const useFormData = () => {
  // const { data: playlistsData } = useQuery({
  //   queryKey: ['playlists'],
  //   queryFn: getPlaylists,
  // });

  const { data: artistsData } = useQuery({
    queryKey: ['artists'],
    queryFn: () => fetchArtists(),
  });

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => fetchCategories(),
  });

  const { data: languagesData } = useQuery({
    queryKey: ['languages'],
    queryFn: () => fetchLanguages(),
  });

  // const playlistOptions = useMemo(
  //   () => playlistsData?.data.playlists ?? [],
  //   [playlistsData],
  // );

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
    // playlistOptions,
    artistOptions,
    categoryOptions,
    languageOptions,
  };
};
