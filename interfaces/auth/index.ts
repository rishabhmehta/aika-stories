export interface LoginUser {
  email: string;
  password: string;
  device: string;
  deviceType: string;
}

export interface Permission {
  create?: 'create';
  view?: 'view';
  update?: 'update';
  delete?: 'delete';
}

export interface GlobalPermission {
  title: string;
  key: string;
  permissions: (keyof Permission)[];
}

export interface User {
  _id: string;
  type: number;
  email: string;
  name: string;
  avatar: string;
}

export interface LoginResponse {
  code: number;
  message: string;
  data: {
    user: User & {
      globalPermissions: GlobalPermission[];
    };
    accessToken: string;
    refreshToken: string;
    timeStamp: string;
  };
}

export interface RefreshTokenResponse {
  code: number;
  message: string;
  data: {
    admin: User;
    token: string;
  };
}
