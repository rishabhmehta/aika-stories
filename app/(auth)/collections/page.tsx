import { Metadata } from 'next';
import { AllCollections } from './_components/all-collections';

export const metadata: Metadata = {
  title: 'All Collections - Saarthi',
};

export default function page() {
  return (
    <>
      <AllCollections />
    </>
  );
}
