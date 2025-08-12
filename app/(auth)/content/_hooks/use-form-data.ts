import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getArtists, getCategories, getPlaylists } from '@/api/content';

export const useFormData = () => {
  const { data: playlistsData } = useQuery({
    queryKey: ['playlists'],
    queryFn: getPlaylists,
  });

  const { data: artistsData } = useQuery({
    queryKey: ['artists'],
    queryFn: getArtists,
  });

  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  const playlistOptions = useMemo(
    () => playlistsData?.data.playlists ?? [],
    [playlistsData],
  );

  const artistOptions = useMemo(
    () => artistsData?.data.artists ?? [],
    [artistsData],
  );

  const categoryOptions = useMemo(
    () => categoriesData?.data.categories ?? [],
    [categoriesData],
  );

  return {
    playlistOptions,
    artistOptions,
    categoryOptions,
  };
};
