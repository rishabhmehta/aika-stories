import { Cursor } from '../common';
import { Permission } from './../auth/index';

export interface ModulePermission {
  title: string;
  key: string;
  permissions: (keyof Permission)[];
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
    nextCursor: Cursor | null;
  };
}

export type AddRoleRequest = RoleBase;

export interface RoleResponse {
  code: number;
  message: string;
  data: Role;
}
