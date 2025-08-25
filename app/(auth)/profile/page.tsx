import ProfileDetails from './profile-details';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'General Settings',
  description: 'Profile',
};

export default function Profile() {
  return (
    <>
      <ProfileDetails />
    </>
  );
}
