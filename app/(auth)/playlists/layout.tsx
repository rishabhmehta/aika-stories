import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Playlists - Saarthi',
  description: 'Manage your playlists and audio content',
};

export default function PlaylistLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
