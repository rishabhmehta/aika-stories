'use client';

// import { getMyPermissions } from '@/api/admin';
import { useQuery } from '@tanstack/react-query';
import React, { createContext, useContext, useEffect } from 'react';
import type { LoginResponse } from '@/interfaces/auth';
import { LocalStorageService } from '@/services/local-storage-service';

export type Module =
  | 'categories'
  | 'playlists'
  | 'collections'
  | 'audios'
  | 'artists'
  | 'roles'
  | 'subadmins'
  | 'notifications'
  | 'users';

// type Action = 'view' | 'create' | 'update' | 'delete';

export const PERMISSION_STORAGE_KEY = 'user_permissions';

interface PermissionContextType {
  permissionData: LoginResponse | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  // hasPermission: (module: Module, action: Action) => boolean;
  // isModuleAccessible: (module: Module) => boolean;
  // isSuperAdmin: boolean;
  clearPermissions: () => void;
}

const PermissionContext = createContext<PermissionContextType | undefined>(
  undefined,
);

export const usePermission = () => {
  const context = useContext(PermissionContext);
  if (context === undefined) {
    throw new Error('usePermission must be used within a PermissionProvider');
  }
  return context;
};

interface PermissionProviderProps {
  children: React.ReactNode;
}

export const PermissionProvider: React.FC<PermissionProviderProps> = ({
  children,
}) => {
  const {
    data: permissionData,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['permissions'],
    queryFn: async () => {
      return LocalStorageService.get<LoginResponse>(PERMISSION_STORAGE_KEY);
      // Try to get permissions from local storage first
      // const cachedPermissions = LocalStorageService.get<LoginResponse>(
      //   PERMISSION_STORAGE_KEY,
      // );

      // if (cachedPermissions) {
      //   return cachedPermissions;
      // }

      // If not in local storage, fetch from API
      // const permissions = await getPermissions();

      // // Store in local storage for future use
      // if (permissions) {
      //   LocalStorageService.set(PERMISSION_STORAGE_KEY, permissions);
      // }

      // return permissions;
    },
  });

  // Update local storage when permissions data changes
  useEffect(() => {
    if (permissionData) {
      LocalStorageService.set(PERMISSION_STORAGE_KEY, permissionData);
    }
  }, [permissionData]);

  // const hasPermission = (module: Module, action: Action): boolean => {
  //   if (!permissionData) return false;

  //   // Super admins have all permissions
  //   // if (permissionData.isSuperAdmin) return true;

  //   // return (
  //   //   permissionData.data.admin.globalPermissions
  //   //     .find((globalPermission) => globalPermission.key === module)
  //   //     ?.permissions.some((permission) => permission === action) || false
  //   // );
  // };

  // // Check if a module is accessible (has at least VIEW permission)
  // const isModuleAccessible = (module: Module): boolean => {
  //   return hasPermission(module, 'view');
  // };

  // const isSuperAdmin = permissionData?.isSuperAdmin || false;

  // Function to clear permissions from local storage (useful for logout)
  const clearPermissions = () => {
    LocalStorageService.remove(PERMISSION_STORAGE_KEY);
    refetch();
  };

  return (
    <PermissionContext.Provider
      value={{
        permissionData: permissionData ?? undefined,
        isLoading,
        isError,
        error,
        // hasPermission,
        // isModuleAccessible,
        // isSuperAdmin,
        clearPermissions,
      }}
    >
      {children}
    </PermissionContext.Provider>
  );
};
