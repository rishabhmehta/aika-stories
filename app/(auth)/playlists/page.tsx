import { Metadata } from 'next';
import { AllPlaylists } from './_components/all-playlists';

export const metadata: Metadata = {
  title: 'All Playlists - Aika',
};

export default function page() {
  return (
    <>
      <AllPlaylists />
    </>
  );
}
