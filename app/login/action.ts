'use server';

import { cookies } from 'next/headers';
import { login } from '@/api/auth';

export async function loginAction(prevState: unknown, formData: FormData) {
  try {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const device = formData.get('device') as string;
    const deviceType = formData.get('deviceType') as string;

    // console.log('Login action triggered with email:', email);
    // console.log('Login action triggered with password:', password);

    if (!email || !password) {
      return {
        success: false,
        error: 'Email and password are required',
      };
    }
    const { data } = await login(email, password, device, deviceType);

    // console.log('Login data:', data);

    const cookieStore = await cookies();
    cookieStore.set({
      name: 'token',
      value: data.accessToken,
      httpOnly: true,
      path: '/',
    });

    cookieStore.set({
      name: 'refreshToken',
      value: data.refreshToken,
      httpOnly: true,
      path: '/',
    });

    // cookieStore.set({
    //   name: 'permissions',
    //   value: JSON.stringify(data.user.globalPermissions),
    //   httpOnly: true,
    // });

    return {
      success: true,
      message: 'Login successful',
      data,
    };
  } catch (error: unknown) {
    console.error('Login action error:', error);
    const message = error instanceof Error ? error.message : 'Login failed';
    return {
      success: false,
      error: message,
    };
  }
}
