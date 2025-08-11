import type { Metadata } from 'next';
import Dashboard from './dashboard';

export const metadata: Metadata = {
  title: 'Dashboard - Aika Stories',
};

export default function Page() {
  return <Dashboard />;
}
