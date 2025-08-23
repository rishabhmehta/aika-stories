// import { Permission } from './../auth';

export interface ModulePermission {
  title: string;
  key: string;
  // permissions: (keyof Permission)[];
  _id: string;
}

export interface RoleBase {
  title: string;
  description: string;
  modulePermission: Omit<ModulePermission, '_id'>[];
}

export interface Role extends RoleBase {
  _id: string;
  key: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
  modulePermission: ModulePermission[];
}

export interface RolesResponse {
  code: number;
  message: string;
  data: {
    roles: Role[];
  };
}

export type AddRoleRequest = RoleBase;

export interface RoleResponse {
  code: number;
  message: string;
  data: Role;
}
