'use client';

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
import { toast } from '@/components/ui/toast';
// import Image from 'next/image';
// import Logo from '@/public/saarthi.svg';
import { useRedirectIfAuth } from '@/hooks/use-redirect-if-auth';
import { useMutation } from '@tanstack/react-query';
import { authQueries } from '@/api/auth/auth';
import { login } from '@/api/auth';
import { LoginRequest } from '@/interfaces/auth';
import { useAuth } from '@/contexts/auth-context';

export default function LoginPage() {
  const router = useRouter();
  useRedirectIfAuth();
  const { onLogin } = useAuth();

  const { mutate: loginUser, isPending: isSubmitting } = useMutation({
    mutationKey: [authQueries.login.Key],
    mutationFn: (data: LoginRequest) => login(data),
    onSuccess(data) {
      onLogin(data);
      toast.success('Login successful');
      router.replace('/');
    },
    onError() {
      toast.failed('Login failed');
    },
  });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!LocalStorageService.get<string>('device')) {
      LocalStorageService.set<string>('device', crypto.randomUUID());
    }
    const device = LocalStorageService.get<string>('device');

    const payload = {
      email: e.currentTarget.email.value,
      password: e.currentTarget.password.value,
      device,
      deviceType: 'WEB',
      deviceModel: navigator.userAgent,
      osVersion: navigator.platform,
      appVersion: navigator.appVersion,
    };
    loginUser(payload as LoginRequest);
  };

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
