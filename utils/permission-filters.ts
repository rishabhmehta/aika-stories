// permissionMapper.ts
// import { GlobalPermission } from '@/interfaces/auth';

// export const createPermissionMapper = (rolePermissions: GlobalPermission[]) => {
//   // Extract only the permissions that have 'view' access
//   const viewablePermissions = rolePermissions
//     .filter((item) => item.permissions.includes('view'))
//     .map((item) => item.key);

//   return {
//     /**
//      * Checks if a user has access to a specific path
//      * @param {string} path - The path to check
//      * @returns {boolean} - True if the user has access, false otherwise
//      */
//     hasAccessToPath: (path: string) => {
//       // Handle root path and dashboard
//       if (path === '/' || path === '/dashboard') {
//         return true;
//       }

//       if (path === '/profile') {
//         return true;
//       }

//       // Handle content section
//       if (path === '/content' || path.startsWith('/content/')) {
//         return ['categories', 'playlists', 'audios', 'artists'].some((key) =>
//           viewablePermissions.includes(key),
//         );
//       }

//       // Handle collections section
//       if (path === '/collections' || path.startsWith('/collections/')) {
//         return ['categories', 'playlists', 'audios', 'artists'].some((key) =>
//           viewablePermissions.includes(key),
//         );
//       }

//       if (path === '/playlists' || path.startsWith('/playlists/')) {
//         return ['categories', 'playlists', 'audios', 'artists'].some((key) =>
//           viewablePermissions.includes(key),
//         );
//       }

//       if (path === '/notifications' || path.startsWith('/notifications/')) {
//         return ['categories', 'playlists', 'audios', 'artists'].some((key) =>
//           viewablePermissions.includes(key),
//         );
//       }

//       // Handle roles section
//       if (path === '/roles' || path.startsWith('/roles/')) {
//         return viewablePermissions.includes('roles');
//       }

//       // Handle subadmins section
//       if (
//         path === '/users/admin-users' ||
//         path.startsWith('/users/admin-users/')
//       ) {
//         return viewablePermissions.includes('subadmins');
//       }

//       // Handle app users section
//       if (path === '/users/app-users' || path.startsWith('/users/app-users/')) {
//         return viewablePermissions.includes('users');
//       }

//       // Handle general users section
//       if (path === '/users') {
//         return ['subadmins', 'users'].some((key) =>
//           viewablePermissions.includes(key),
//         );
//       }

//       // By default, allow access to common routes (like 404, 403, login, etc.)
//       if (path === '/404' || path === '/403' || path === '/login') {
//         return true;
//       }

//       return false;
//     },
//   };
// };
