'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { LocalStorageService } from '@/services/local-storage-service';
import { PERMISSION_STORAGE_KEY } from '@/contexts/permission-context';
import { loginAction } from './action';
import { toast } from '@/components/ui/toast';
// import Image from 'next/image';
// import Logo from '@/public/saarthi.svg';
import Loading from '@/components/ui/loading';

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const userPermissions = LocalStorageService.get(PERMISSION_STORAGE_KEY);
    if (userPermissions) {
      router.push('/');
    }
    setIsLoading(false);
  }, [router]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;
    try {
      setIsSubmitting(true);
      const formData = new FormData(e.currentTarget);
      const device =
        LocalStorageService.get<string>('device') || crypto.randomUUID();
      formData.append('device', device); // Add device info if needed
      formData.append('deviceType', 'WEB');
      const response = await loginAction(undefined, formData);

      if (response?.success && response.data) {
        // LocalStorageService.set(
        //   PERMISSION_STORAGE_KEY,
        //   response.data.user.globalPermissions,
        // );
        LocalStorageService.set('device', device);
        LocalStorageService.set('token', response.data.accessToken);
        LocalStorageService.set('refreshToken', response.data.refreshToken);
        LocalStorageService.set('userId', response.data.user.id);
        toast.success('Login successful', response.message);
        router.replace('/');
        return;
      }

      toast.failed('Login failed', 'Please enter correct email and password');
    } catch {
      toast.failed('Login failed', 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loading />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <Card className="drop-shadow-card w-full max-w-md border-none">
        <CardHeader>
          <CardTitle className="flex items-center justify-center gap-2 text-center text-2xl font-bold">
            {/* <Image src={Logo} alt="Saarthi Logo" width={32} height={32} /> */}
            <p>Sign in to Aika Stories</p>
          </CardTitle>
        </CardHeader>
        <form onSubmit={onSubmit} className="space-y-8">
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Enter your email"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                placeholder="Enter your password"
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button
              type="submit"
              className="w-full rounded-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
