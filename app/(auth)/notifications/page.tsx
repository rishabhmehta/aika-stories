import type { Metadata } from 'next';
import { AllNotifications } from './_components/all-notifications';

export const metadata: Metadata = {
  title: 'Notifications',
};

export default function Page() {
  return (
    <>
      <AllNotifications />
    </>
  );
}
