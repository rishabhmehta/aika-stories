'use client';

import { LocalStorageService } from '@/services/local-storage-service';

export type ClientDevice = {
  device: string;
  deviceType: 'WEB';
  deviceModel: string;
  osVersion: string;
  appVersion: string;
};

export function getClientDevice(): ClientDevice {
  if (!LocalStorageService.get<string>('device')) {
    LocalStorageService.set<string>('device', crypto.randomUUID());
  }

  const device = LocalStorageService.get<string>('device')!;
  return {
    device,
    deviceType: 'WEB',
    deviceModel:
      typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
    osVersion:
      typeof navigator !== 'undefined' ? navigator.platform : 'unknown',
    appVersion:
      typeof navigator !== 'undefined' ? navigator.appVersion : 'unknown',
  };
}
