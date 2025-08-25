/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useEffect, useRef, useState } from 'react';
import TopBar from '@/components/common/top-bar';
import MainLayout from '@/components/layout/main-layout';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { CardContent } from '@/components/ui/card';
// import { RiDeleteBinLine } from 'react-icons/ri';
import FieldContainer from './_components/field-container';
import { GridTwoCols } from './_components/grid-two-cols';
import { FieldGroup } from './_components/field-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useCreateForm, BaseFormData } from '@/contexts/form-context';
import { compose, isEmail, isPhoneNumber, minLength } from '@/validation';
import { useMutation, useQuery } from '@tanstack/react-query';
import { logout } from '@/api/auth';
import { useRouter } from 'next/navigation';
// import { uploadFile } from '@/api/files';
import { LocalStorageService } from '@/services/local-storage-service';
import { toast } from '@/components/ui/toast';
import { fetchAdminById, updateAdmin } from '@/api/admin';
import { useAuth } from '@/contexts/auth-context';

interface ProfileFormData extends BaseFormData {
  name: string;
  email: string;
  phone: string;
  password: string;
}

// type UploadFileArgs = {
//   type:
//     | 'audio'
//     | 'category'
//     | 'playlist'
//     | 'profile'
//     | 'routine'
//     | 'audio-image';
//   files: File[];
//   bucket_type: 'public' | 'private';
// };

// type UploadFileResponse = {
//   data: {
//     url: string;
//   };
// };

const ProfileDetails = () => {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const userId = LocalStorageService.get('userId');

  // State for managing profile image
  const [, setSelectedImage] = useState<File | null>(null);
  // const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  // const [isDeletingImage, setIsDeletingImage] = useState(false);
  const { onLogout } = useAuth();

  const { data: userData } = useQuery({
    queryKey: ['admin-user', userId],
    queryFn: () => fetchAdminById(userId as string),
    enabled: !!userId,
  });

  const logoutMutation = useMutation({
    mutationFn: () =>
      logout({ device: LocalStorageService.get('device') || '' }),
    onSuccess: () => {
      onLogout();
      router.push('/login');
    },
  });

  // const uploadImageMutation = useMutation<
  //   UploadFileResponse,
  //   Error,
  //   UploadFileArgs
  // >({
  //   mutationFn: uploadFile,
  //   onSuccess: async (data) => {
  //     await updateProfileMutation.mutateAsync({
  //       id: userId as string,
  //       formData: { avatar: data.data.url },
  //     });

  //     setSelectedImage(null);
  //     setPreviewUrl(null);
  //     setIsUploadingImage(false);
  //     toast.success('Profile picture updated successfully');
  //     refetchUserData();
  //   },
  //   onError: (error) => {
  //     setIsUploadingImage(false);
  //     toast.failed(error.message ?? 'Failed to upload image');
  //   },
  // });

  // const deleteImageMutation = useMutation({
  //   mutationFn: () => updateAdminUser(userId as string, { avatar: '' }),
  //   onSuccess: () => {
  //     setIsDeletingImage(false);
  //     toast.success('Profile picture removed successfully');
  //     refetchUserData();
  //   },
  //   onError: () => {
  //     setIsDeletingImage(false);
  //     toast.failed('Failed to remove profile picture');
  //   },
  // });

  const updateProfileMutation = useMutation({
    mutationFn: (data: {
      id: string;
      formData: Partial<ProfileFormData & { avatar?: string | null }>;
    }) =>
      updateAdmin(data.id, {
        name: data.formData.name as string,
        email: data.formData.email as string,
        phone: data.formData.phone as string,
        ...(data.formData.password && { password: data.formData.password }),
        ...(data.formData.avatar !== undefined &&
          data.formData.avatar !== null && { avatar: data.formData.avatar }),
      }),
    onSuccess: (_, variables) => {
      if (variables.formData.password) {
        oldPassword.onChange('');
        password.onChange('');
        toast.success('Password updated successfully');
      } else {
        toast.success('Profile updated successfully');
      }
    },
    onError: () => {
      toast.failed('Failed to update profile');
    },
  });

  const form = useCreateForm<ProfileFormData>({
    name: userData?.data?.name || '',
    email: userData?.data?.email || '',
    phone: userData?.data?.phone || '',
    password: '',
  });

  useEffect(() => {
    if (userData?.data) {
      form.setValues({
        name: userData.data.name,
        email: userData.data.email,
        phone: userData.data.phone,
        password: '',
      });
    }
  }, [userData]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      toast.failed('Please select a JPEG or PNG image');
      return;
    }

    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.failed('File size must be less than 5MB');
      return;
    }

    setSelectedImage(file);
    // setPreviewUrl(URL.createObjectURL(file));

    setIsUploadingImage(true);
    // uploadImageMutation.mutate({
    //   type: 'profile',
    //   files: [file],
    //   bucket_type: 'public',
    // });
  };

  const handleImageUpload = () => {
    fileInputRef.current?.click();
  };

  // const handleImageDelete = () => {
  //   if (!userData?.data?.avatar) {
  //     toast.failed('No profile picture to delete');
  //     return;
  //   }

  //   setIsDeletingImage(true);
  //   deleteImageMutation.mutate();
  // };

  const name = form.register({
    name: 'name',
    initialValue: '',
    validate: compose(minLength(3, 'Name must be at least 3 characters')),
  });

  const email = form.register({
    name: 'email',
    initialValue: '',
    validate: compose(isEmail('Please enter a valid email address')),
  });

  const phone = form.register({
    name: 'phone',
    initialValue: '',
    validate: compose(isPhoneNumber('Please enter a valid phone number')),
  });

  const password = form.register({
    name: 'password',
    initialValue: '',
    validate: compose(minLength(8, 'Password must be at least 8 characters')),
  });

  const oldPassword = form.register({
    name: 'oldPassword',
    initialValue: '',
    validate: compose(minLength(1, 'Old password is required')),
  });

  const handlePublish = () => {
    form.submitForm(handleFormSubmit);
  };

  const handleFormSubmit = async (formData: ProfileFormData) => {
    const userId = LocalStorageService.get('userId');
    if (!userId) {
      toast.failed('User ID not found');
      return;
    }
    const updateData: Partial<ProfileFormData> = {};
    if (formData.name) updateData.name = formData.name;
    if (formData.email) updateData.email = formData.email;
    if (formData.phone) updateData.phone = formData.phone;

    updateProfileMutation.mutate({
      id: userId as string,
      formData: updateData,
    });
  };

  const handlePasswordChange = () => {
    form.submitForm(handlePasswordFormSubmit);
  };

  const handlePasswordFormSubmit = async (formData: ProfileFormData) => {
    const userId = LocalStorageService.get('userId');
    if (!userId) {
      toast.failed('User ID not found');
      return;
    }

    if (!formData.oldPassword || !formData.password) {
      toast.failed('Both old and new password are required');
      return;
    }

    if (formData.oldPassword === formData.password) {
      toast.failed('Old password and new password must be different');
      return;
    }

    updateProfileMutation.mutate({
      id: userId as string,
      formData: {
        password: formData.password,
      },
    });
  };

  const handleLogout = async () => {
    logoutMutation.mutate();
  };

  // const getCurrentAvatarUrl = () => {
  //   if (previewUrl) return previewUrl;
  //   return (
  //     userData?.data?.avatar ||
  //     'https://ui-avatars.com/api/?name=Person&background=random'
  //   );
  // };

  return (
    <>
      <TopBar>
        <div className="flex grow items-center justify-between">
          <h1 className="hidden sm:block">General Settings</h1>
        </div>
      </TopBar>
      <MainLayout className="flex flex-col gap-4">
        <Card className="shadow-none">
          <CardContent className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Avatar className="h-16 w-16">
                  {/* <AvatarImage src={getCurrentAvatarUrl()} /> */}
                  <AvatarFallback>
                    {userData?.data?.name?.charAt(0) || 'CN'}
                  </AvatarFallback>
                </Avatar>
                {isUploadingImage && (
                  <div className="bg-opacity-50 absolute inset-0 flex items-center justify-center rounded-full bg-black">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                  </div>
                )}
              </div>
              <div className="flex flex-col">
                <h1 className="text-base font-semibold">Profile Picture</h1>
                <p className="text-xs font-semibold text-gray-500">
                  JPEG and PNG Format Only
                </p>
                {isUploadingImage && (
                  <p className="mt-1 text-xs text-blue-600">
                    Uploading image...
                  </p>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              {/* <Button
                variant="transparent"
                size="icon"
                onClick={handleImageDelete}
                disabled={isDeletingImage || !userData?.data?.avatar}
              >
                <RiDeleteBinLine className="text-destructive" />
              </Button> */}
              <Button onClick={handleImageUpload} disabled={isUploadingImage}>
                {isUploadingImage ? 'Uploading...' : 'Upload'}
              </Button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={handleFileSelect}
              className="hidden"
            />
          </CardContent>
        </Card>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handlePublish();
          }}
        >
          <FieldContainer title="Profile Information">
            <GridTwoCols>
              <FieldGroup>
                <Label>First Name</Label>
                <Input
                  type="text"
                  placeholder="Enter your first name"
                  value={name.value as string}
                  onChange={(e) => name.onChange(e.target.value)}
                  onBlur={name.onBlur}
                  className={name.touched && name.error ? 'border-red-500' : ''}
                />
                {name.touched && name.error && (
                  <p className="mt-1 text-sm text-red-500">{name.error}</p>
                )}
              </FieldGroup>
              <FieldGroup>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email.value as string}
                  onChange={(e) => email.onChange(e.target.value)}
                  onBlur={email.onBlur}
                  className={
                    email.touched && email.error ? 'border-red-500' : ''
                  }
                />
                {email.touched && email.error && (
                  <p className="mt-1 text-sm text-red-500">{email.error}</p>
                )}
              </FieldGroup>
              <FieldGroup>
                <Label>Phone</Label>
                <Input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone.value as string}
                  onChange={(e) => phone.onChange(e.target.value)}
                  onBlur={phone.onBlur}
                  className={
                    phone.touched && phone.error ? 'border-red-500' : ''
                  }
                />
                {phone.touched && phone.error && (
                  <p className="mt-1 text-sm text-red-500">{phone.error}</p>
                )}
              </FieldGroup>
            </GridTwoCols>
            <GridTwoCols className="grid-cols-1 place-items-end">
              <Button type="submit" disabled={updateProfileMutation.isPending}>
                {updateProfileMutation.isPending ? 'Saving...' : 'Save'}
              </Button>
            </GridTwoCols>
          </FieldContainer>
        </form>

        <FieldContainer title="Password">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handlePasswordChange();
            }}
          >
            <GridTwoCols>
              <FieldGroup>
                <Label>Old Password</Label>
                <Input
                  type="password"
                  placeholder="Old Password"
                  value={oldPassword.value as string}
                  onChange={(e) => oldPassword.onChange(e.target.value)}
                  onBlur={oldPassword.onBlur}
                  className={
                    oldPassword.touched && oldPassword.error
                      ? 'border-red-500'
                      : ''
                  }
                />
                {oldPassword.touched && oldPassword.error && (
                  <p className="mt-1 text-sm text-red-500">
                    {oldPassword.error}
                  </p>
                )}
              </FieldGroup>
              <FieldGroup>
                <Label>New Password</Label>
                <Input
                  type="password"
                  placeholder="New Password"
                  value={password.value as string}
                  onChange={(e) => password.onChange(e.target.value)}
                  onBlur={password.onBlur}
                  className={
                    password.touched && password.error ? 'border-red-500' : ''
                  }
                />
                {password.touched && password.error && (
                  <p className="mt-1 text-sm text-red-500">{password.error}</p>
                )}
              </FieldGroup>
            </GridTwoCols>
            <GridTwoCols className="mt-2 grid-cols-1 place-items-end">
              <Button type="submit" disabled={updateProfileMutation.isPending}>
                {updateProfileMutation.isPending ? 'Saving...' : 'Save'}
              </Button>
            </GridTwoCols>
          </form>
        </FieldContainer>

        <Card className="shadow-none">
          <CardContent className="flex items-center justify-between">
            <span className="font-semibold">Logout</span>
            <Button variant="destructive" onClick={handleLogout}>
              Logout
            </Button>
          </CardContent>
        </Card>
      </MainLayout>
    </>
  );
};

export default ProfileDetails;
