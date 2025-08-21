import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Collections - Saarthi',
  description: 'Manage your collections and audio content',
};

export default function CollectionsLayout({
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
